#!/usr/bin/env node
/**
 * Printora — One-time backfill: sets `paymentStatus` on any existing
 * Order document created before that field existed (same `.lean()` /
 * schema-default gotcha as scripts/backfill-product-active.mjs — Mongoose
 * defaults don't retroactively apply to already-stored documents).
 *
 * COD orders backfill to 'pending' (cash not yet collected); every other
 * payment method backfills to 'paid', matching this project's mock,
 * no-real-gateway checkout flow.
 *
 * Idempotent — only touches orders missing the field. Run:
 *   node scripts/backfill-order-payment-status.mjs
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

  const orders = mongoose.connection.collection('orders');

  const missing = await orders.countDocuments({ paymentStatus: { $exists: false } });
  console.log(`Orders missing 'paymentStatus': ${missing}`);

  const codResult = await orders.updateMany(
    { paymentStatus: { $exists: false }, 'payment.method': 'cod' },
    { $set: { paymentStatus: 'pending' } },
  );
  const otherResult = await orders.updateMany(
    { paymentStatus: { $exists: false } },
    { $set: { paymentStatus: 'paid' } },
  );
  console.log(`Backfilled ${codResult.modifiedCount} COD orders to 'pending'.`);
  console.log(`Backfilled ${otherResult.modifiedCount} remaining orders to 'paid'.`);

  const stillMissing = await orders.countDocuments({ paymentStatus: { $exists: false } });
  console.log(`✓ Orders missing 'paymentStatus' after backfill: ${stillMissing}`);

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Backfill failed:', err);
  process.exit(1);
});
