#!/usr/bin/env node
/**
 * Printora — One-time: point Visiting Cards product images at the local
 * files in public/images/visiting-cards/ instead of external Pexels URLs.
 * Only the `imageUrl` field is touched, only on the visiting-cards
 * category's products — no other field or category is modified.
 *
 * Run: node scripts/update-visiting-card-images.mjs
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

// productId -> local file under public/images/visiting-cards/
const IMAGE_BY_PRODUCT = {
  'product-vc-001': 'glossy-visiting-card.jpg', // Standard Glossy Visiting Cards
  'product-vc-002': 'matte-visiting-card.jpg', // Standard Matte Visiting Cards
  'product-vc-003': 'premium-visiting-card.jpg', // Premium Glossy Laminated Cards
  'product-vc-004': 'soft-touch-visiting-card.jpg', // Premium Matte Laminated Cards
  'product-vc-005': 'luxury-visiting-card.jpg', // Premium Plus Glossy Cards
  'product-vc-006': 'standard-visiting-card.jpg', // Rounded Corner Visiting Cards
};

async function main() {
  const uri = loadMongoUri();
  await mongoose.connect(uri);
  console.log('Connected to MongoDB.');

  const categories = mongoose.connection.collection('categories');

  for (const [productId, filename] of Object.entries(IMAGE_BY_PRODUCT)) {
    const imageUrl = `/images/visiting-cards/${filename}`;
    const result = await categories.updateOne(
      { slug: 'visiting-cards', 'products.id': productId },
      { $set: { 'products.$.imageUrl': imageUrl } },
    );
    console.log(`${productId} -> ${imageUrl}  (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
