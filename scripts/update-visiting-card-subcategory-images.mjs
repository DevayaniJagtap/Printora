#!/usr/bin/env node
/**
 * Printora — Point every Visiting Cards sub-category's product images at
 * local files in public/images/visiting-cards/, replacing the remaining
 * external Pexels URLs. Companion to scripts/update-visiting-card-images.mjs
 * (which handled the top-level "visiting-cards" category) — this covers the
 * 16 fine-grained sub-categories (Matte Finish Cards, Spot UV Cards, etc.)
 * that each have their own Category document with their own products[].
 *
 * All 4 SKUs within a sub-category (e.g. 100pcs/250pcs x 2 finishes) share
 * one representative photo per sub-category, same as real catalog photography.
 * Only imageUrl is touched — no other field.
 *
 * Run: node scripts/update-visiting-card-subcategory-images.mjs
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

// categorySlug -> local file under public/images/visiting-cards/
const IMAGE_BY_CATEGORY = {
  'standard-visiting-cards': 'standard-visiting-card.jpg',
  'matte-finish-cards': 'matte-visiting-card.jpg',
  'glossy-laminated-cards': 'glossy-visiting-card.jpg',
  'rounded-corner-cards': 'folded-visiting-card.jpg',
  'spot-uv-cards': 'spot-uv-visiting-card.jpg',
  'foil-stamped-cards': 'raised-foil-visiting-card.jpg',
  'soft-touch-velvet-cards': 'soft-touch-visiting-card.jpg',
  'raised-print-cards': 'textured-visiting-card.jpg',
  'magnetic-business-cards': 'magnetic-visiting-card.jpg',
  'square-cards': 'square-visiting-card.jpg',
  'leaf-cards': 'linen-visiting-card.jpg',
  'mini-cards': 'mini-visiting-card.jpg',
  'qr-code-cards': 'kraft-visiting-card.jpg',
  'nfc-smart-cards': 'premium-visiting-card.jpg',
  'design-templates': 'luxury-visiting-card.jpg',
  'upload-your-design': 'standard-visiting-card.jpg',
};

async function main() {
  const uri = loadMongoUri();
  await mongoose.connect(uri);
  console.log('Connected to MongoDB.');

  const categories = mongoose.connection.collection('categories');

  for (const [categorySlug, filename] of Object.entries(IMAGE_BY_CATEGORY)) {
    const imageUrl = `/images/visiting-cards/${filename}`;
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
