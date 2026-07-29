#!/usr/bin/env node
/**
 * Printora — Point every Stamps & Ink product's imageUrl at local files in
 * public/images/stamps-and-ink/, replacing the remaining external Pexels
 * URLs. Covers all 10 Stamps & Ink categories (40 products total). All 4
 * SKU variants within a category share one representative photo, same as
 * real catalog photography. Only imageUrl is written — no other field.
 *
 * Run: node scripts/update-stamps-and-ink-images.mjs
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

const IMG = (name) => `/images/stamps-and-ink/${name}`;

// categorySlug -> local file (every product in the category shares one image)
const IMAGE_BY_CATEGORY = {
  'round-self-inking': IMG('round-self-inking-stamp.jpg'),
  'rectangle-self-inking': IMG('rectangle-self-inking-stamp.jpg'),
  'address-stamps': IMG('address-stamp.jpg'),
  'signature-stamps': IMG('signature-stamp.jpg'),
  'rubber-stamps': IMG('rubber-stamp.jpg'),
  'wooden-handle-stamps': IMG('wooden-handle-stamp.jpg'),
  'wax-seal-stamps': IMG('wax-seal-stamp.jpg'),
  'stamp-ink-pads': IMG('stamp-ink-pad.jpg'),
  'ink-refills': IMG('ink-refill.jpg'),
  embossers: IMG('embosser.jpg'),
};

async function main() {
  const uri = loadMongoUri();
  await mongoose.connect(uri);
  console.log('Connected to MongoDB.');

  const categories = mongoose.connection.collection('categories');

  for (const [categorySlug, imageUrl] of Object.entries(IMAGE_BY_CATEGORY)) {
    const result = await categories.updateOne(
      { slug: categorySlug },
      { $set: { 'products.$[].imageUrl': imageUrl } },
    );
    console.log(`${categorySlug} -> ${imageUrl}  (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
