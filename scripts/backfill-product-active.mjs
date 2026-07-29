#!/usr/bin/env node
/**
 * Printora — One-time backfill: sets `active: true` on every
 * Category.products[] entry that doesn't already have the field set.
 *
 * Why this is needed: Mongoose's `.lean()` reads (used throughout
 * actions/catalog.ts) do NOT apply schema defaults — they return exactly
 * what's stored in MongoDB. Products migrated before the `active` field
 * existed have no `active` key at all, not `true`. If the catalog query
 * filters strictly on `active === true`, every one of those legacy
 * products would silently disappear from the live site. This script
 * makes the field explicit on every existing product first, so that
 * strict-equality filtering is safe.
 *
 * Idempotent — only touches products missing the field; safe to re-run.
 * Run: node scripts/backfill-product-active.mjs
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

  const before = await categories
    .aggregate([{ $unwind: '$products' }, { $match: { 'products.active': { $exists: false } } }, { $count: 'count' }])
    .toArray();
  console.log(`Products missing 'active' before backfill: ${before[0]?.count ?? 0}`);

  const result = await categories.updateMany(
    {},
    { $set: { 'products.$[elem].active': true } },
    { arrayFilters: [{ 'elem.active': { $exists: false } }] },
  );
  console.log(`Matched ${result.matchedCount} categories, modified ${result.modifiedCount}.`);

  const after = await categories
    .aggregate([{ $unwind: '$products' }, { $match: { 'products.active': { $exists: false } } }, { $count: 'count' }])
    .toArray();
  console.log(`Products missing 'active' after backfill: ${after[0]?.count ?? 0}`);

  const totalActive = await categories
    .aggregate([{ $unwind: '$products' }, { $match: { 'products.active': true } }, { $count: 'count' }])
    .toArray();
  console.log(`✓ Products with active === true: ${totalActive[0]?.count ?? 0}`);

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Backfill failed:', err);
  process.exit(1);
});
