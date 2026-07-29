#!/usr/bin/env node
/**
 * Printora — One-time backfill: sets `role` on any existing User document
 * created before that field existed on the schema (same `.lean()` /
 * `.aggregate()` gotcha as scripts/backfill-product-active.mjs and
 * scripts/backfill-order-payment-status.mjs — Mongoose schema defaults only
 * apply when hydrating a full document, never to raw aggregation/lean reads,
 * so admin User Management saw a blank Role column for these accounts).
 *
 * Missing role backfills to 'user' — the exact same value the schema
 * default already implied for every normal (non-admin) sign-in.
 *
 * Idempotent — only touches users missing the field. Run:
 *   node scripts/backfill-user-role.mjs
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

  const users = mongoose.connection.collection('users');

  const missing = await users.countDocuments({ role: { $exists: false } });
  console.log(`Users missing 'role': ${missing}`);

  const result = await users.updateMany({ role: { $exists: false } }, { $set: { role: 'user' } });
  console.log(`Backfilled ${result.modifiedCount} users to role: 'user'.`);

  const stillMissing = await users.countDocuments({ role: { $exists: false } });
  console.log(`✓ Users missing 'role' after backfill: ${stillMissing}`);

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Backfill failed:', err);
  process.exit(1);
});
