#!/usr/bin/env node
/**
 * Printora — One-time backfill: sets `soldCount: 0` and `createdAt: <now>`
 * on every Category.products[] entry that doesn't already have the field.
 *
 * Why this is needed: Mongoose's `.lean()` reads (used throughout
 * actions/catalog.ts) do NOT apply schema defaults — they return exactly
 * what's stored in MongoDB. Products created before these fields existed
 * have no `soldCount`/`createdAt` key at all. The homepage "Most Popular
 * Products" (sorted by soldCount desc) and "Trending Products" (sorted by
 * createdAt desc) sections need every product to have both fields so the
 * sort is well-defined for the whole catalog, not just newly-added products.
 *
 * Idempotent — only touches products missing a given field; safe to re-run.
 * Run: node scripts/backfill-product-soldcount-createdat.mjs
 */

import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

function loadMongoUri() {
  const env = readFileSync(resolve(ROOT, '.env.local'), 'utf-8');
  for (const line of env.split(/\r?\n/)) {
    const m = line.match(/^MONGODB_URI=(.+)$/);
    if (m) return m[1].trim().replace(/^["']|["']$/g, '');
  }
  throw new Error('MONGODB_URI not found in .env.local');
}

async function main() {
  const uri = loadMongoUri();
  await mongoose.connect(uri);
  console.log('Connected to MongoDB.');

  const categories = mongoose.connection.collection('categories');
  const now = new Date();

  const beforeSold = await categories
    .aggregate([{ $unwind: '$products' }, { $match: { 'products.soldCount': { $exists: false } } }, { $count: 'count' }])
    .toArray();
  console.log(`Products missing 'soldCount' before backfill: ${beforeSold[0]?.count ?? 0}`);

  const beforeCreated = await categories
    .aggregate([{ $unwind: '$products' }, { $match: { 'products.createdAt': { $exists: false } } }, { $count: 'count' }])
    .toArray();
  console.log(`Products missing 'createdAt' before backfill: ${beforeCreated[0]?.count ?? 0}`);

  const soldResult = await categories.updateMany(
    {},
    { $set: { 'products.$[elem].soldCount': 0 } },
    { arrayFilters: [{ 'elem.soldCount': { $exists: false } }] },
  );
  console.log(`soldCount backfill — matched ${soldResult.matchedCount} categories, modified ${soldResult.modifiedCount}.`);

  const createdResult = await categories.updateMany(
    {},
    { $set: { 'products.$[elem].createdAt': now } },
    { arrayFilters: [{ 'elem.createdAt': { $exists: false } }] },
  );
  console.log(`createdAt backfill — matched ${createdResult.matchedCount} categories, modified ${createdResult.modifiedCount}.`);

  const afterSold = await categories
    .aggregate([{ $unwind: '$products' }, { $match: { 'products.soldCount': { $exists: false } } }, { $count: 'count' }])
    .toArray();
  console.log(`Products missing 'soldCount' after backfill: ${afterSold[0]?.count ?? 0}`);

  const afterCreated = await categories
    .aggregate([{ $unwind: '$products' }, { $match: { 'products.createdAt': { $exists: false } } }, { $count: 'count' }])
    .toArray();
  console.log(`Products missing 'createdAt' after backfill: ${afterCreated[0]?.count ?? 0}`);

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Backfill failed:', err);
  process.exit(1);
});
