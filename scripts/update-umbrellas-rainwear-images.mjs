#!/usr/bin/env node
/**
 * Printora — Point every Umbrellas & Rainwear product's imageUrl at
 * local files in public/images/umbrellas/, replacing the remaining
 * external Pexels URLs. Covers all 11 sub-categories (45 products, one
 * shared image per category, per the exact mapping given) plus the
 * "umbrellas-rainwear" parent category's own 11 curated products
 * (mapped individually by name, reusing the same files). Only imageUrl
 * is written — no other field.
 *
 * Run: node scripts/update-umbrellas-rainwear-images.mjs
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

const IMG = (name) => `/images/umbrellas/${name}`;

// Sub-categories: exact mapping as given, every product in the category shares one image.
const IMAGE_BY_CATEGORY = {
  'single-fold-umbrellas': IMG('single-fold-umbrellas.jpg'),
  'two-fold-umbrellas': IMG('two-fold-umbrellas.jpg'),
  'golf-umbrellas': IMG('golf-umbrellas.jpg'),
  'sun-umbrellas': IMG('sun-umbrellas.jpg'),
  'promotional-umbrellas': IMG('promotional-umbrellas.jpg'),
  rainsuits: IMG('rainsuits.jpg'),
  'waterproof-jackets': IMG('waterproof-jackets.jpg'),
  'corporate-raincoats': IMG('corporate-raincoats.jpg'),
  'safari-rain-suits': IMG('safari-rain-suits.jpg'),
  'waterproof-rain-caps': IMG('waterproof-rain-caps.jpg'),
  'bag-covers': IMG('bag-covers.jpg'),
};

// "umbrellas-rainwear" parent category: each product is a different type, mapped individually by name.
const PARENT_IMAGE_BY_PRODUCT = {
  'product-umbs-001': IMG('single-fold-umbrellas.jpg'), // Single Fold Umbrellas
  'product-umbs-002': IMG('two-fold-umbrellas.jpg'), // Two-Fold Umbrellas
  'product-umbs-003': IMG('golf-umbrellas.jpg'), // Golf Umbrellas
  'product-umbs-004': IMG('sun-umbrellas.jpg'), // Sun Three Fold Umbrellas
  'product-umbs-005': IMG('sun-umbrellas.jpg'), // Sun Two Fold Umbrellas
  'product-umbs-006': IMG('promotional-umbrellas.jpg'), // Promotional Umbrellas
  'product-umbs-007': IMG('single-fold-umbrellas.jpg'), // Bulk Single Fold Umbrellas
  'product-umbs-008': IMG('corporate-raincoats.jpg'), // Corporate Raincoats
  'product-umbs-009': IMG('waterproof-jackets.jpg'), // Scott Waterproof Jackets
  'product-umbs-010': IMG('waterproof-rain-caps.jpg'), // Waterproof Rain Caps
  'product-umbs-011': IMG('bag-covers.jpg'), // Waterproof Bag Covers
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

  for (const [productId, imageUrl] of Object.entries(PARENT_IMAGE_BY_PRODUCT)) {
    const result = await categories.updateOne(
      { slug: 'umbrellas-rainwear', 'products.id': productId },
      { $set: { 'products.$.imageUrl': imageUrl } },
    );
    console.log(`umbrellas-rainwear/${productId} -> ${imageUrl}  (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
