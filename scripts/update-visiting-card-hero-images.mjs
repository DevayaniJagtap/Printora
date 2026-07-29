#!/usr/bin/env node
/**
 * Printora — Fix the category-level hero.image field for every Visiting
 * Cards category (parent + 16 sub-categories). This is the large banner
 * image at the top of each /category/[slug] page, separate from the
 * per-product imageUrl fields already fixed in
 * scripts/update-visiting-card-images.mjs and
 * scripts/update-visiting-card-subcategory-images.mjs — all 17 categories
 * were still pointing hero.image at the same old Pexels photo.
 *
 * Each category reuses the same local file already assigned to its
 * products, so the hero banner and product cards stay visually consistent.
 *
 * Run: node scripts/update-visiting-card-hero-images.mjs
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

// categorySlug -> local file under public/images/visiting-cards/ (matches each category's product image)
const IMAGE_BY_CATEGORY = {
  'visiting-cards': 'glossy-visiting-card.jpg',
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
      { $set: { 'hero.image': imageUrl } },
    );
    console.log(`${categorySlug} hero -> ${imageUrl}  (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
