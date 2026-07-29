#!/usr/bin/env node
/**
 * Printora — Point every Clothing, Caps & Bags product's imageUrl at local
 * files in public/images/clothing-caps-bags/, replacing the remaining
 * external Pexels URLs. Covers all 16 sub-categories (98 products, one
 * shared image per category, per the exact mapping given) plus the
 * "clothing-bags" parent category's own 9 curated products (mapped
 * individually by name, reusing the same files). Only imageUrl is
 * written — no other field.
 *
 * Run: node scripts/update-clothing-caps-bags-images.mjs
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

const IMG = (name) => `/images/clothing-caps-bags/${name}`;

// Sub-categories: exact mapping as given, every product in the category shares one image.
const IMAGE_BY_CATEGORY = {
  'polo-t-shirts': IMG('polo-tshirt.jpg'),
  'full-sleeve-t-shirts': IMG('full-sleeve-tshirt.jpg'),
  'custom-dress-shirts': IMG('custom-dress-shirt.jpg'),
  'embroidered-shirts': IMG('embroidered-shirt.jpg'),
  hoodies: IMG('hoodie.jpg'),
  'custom-caps': IMG('custom-cap.jpg'),
  'bucket-hats': IMG('bucket-hat.jpg'),
  beanies: IMG('beanie.jpg'),
  backpacks: IMG('backpack.jpg'),
  'laptop-bags': IMG('laptop-bag.jpg'),
  'travel-bags': IMG('travel-bag.jpg'),
  'duffle-bags': IMG('duffle-bag.jpg'),
  'embroidered-laptop-bags': IMG('embroidered-laptop-bag.jpg'),
  'corporate-uniforms': IMG('corporate-uniform.jpg'),
  'sports-jerseys': IMG('sports-jersey.jpg'),
  aprons: IMG('apron.jpg'),
};

// "clothing-bags" parent category: each product is a different type, mapped individually by name.
const PARENT_IMAGE_BY_PRODUCT = {
  'product-cb-001': IMG('polo-tshirt.jpg'), // Classic Cotton Polo Shirt
  'product-cb-002': IMG('full-sleeve-tshirt.jpg'), // Full Sleeve Graphic T-Shirt
  'product-cb-003': IMG('hoodie.jpg'), // Classic Pullover Hoodie
  'product-cb-004': IMG('custom-cap.jpg'), // Embroidered Baseball Cap
  'product-cb-005': IMG('backpack.jpg'), // Branded Canvas Backpack
  'product-cb-006': IMG('laptop-bag.jpg'), // Corporate Laptop Bag
  'product-cb-007': IMG('custom-dress-shirt.jpg'), // Corporate Dress Shirt
  'product-cb-008': IMG('polo-tshirt.jpg'), // Women's Slim-Fit Polo Shirt
  'product-cb-009': IMG('polo-tshirt.jpg'), // Performance Dry-Fit Polo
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
      { slug: 'clothing-bags', 'products.id': productId },
      { $set: { 'products.$.imageUrl': imageUrl } },
    );
    console.log(`clothing-bags/${productId} -> ${imageUrl}  (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
