#!/usr/bin/env node
/**
 * Printora — Point every Pens product's imageUrl at local files in
 * public/images/pens/, replacing the remaining external Pexels URLs.
 * Covers all 10 Pens sub-categories (40 products, one shared image per
 * category, per the exact mapping given) plus the "pens" parent
 * category's own 6 curated products (mapped individually by name,
 * reusing the same files). Only imageUrl is written — no other field.
 *
 * Run: node scripts/update-pens-images.mjs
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

const IMG = (name) => `/images/pens/${name}`;

// Sub-categories: exact mapping as given, every product in the category shares one image.
const IMAGE_BY_CATEGORY = {
  ballpoint: IMG('classic-ballpoint.jpg'),
  'metal-ballpoint': IMG('metal-ballpoint.jpg'),
  'twist-ballpoint': IMG('twist-ballpoint.jpg'),
  gel: IMG('gel-pens.jpg'),
  rollerball: IMG('rollerball-pens.jpg'),
  fountain: IMG('fountain-pens.jpg'),
  'budget-promo': IMG('budget-promo-pens.jpg'),
  executive: IMG('executive-gift-pens.jpg'),
  stylus: IMG('stylus-pens.jpg'),
  'eco-friendly': IMG('eco-friendly-pens.jpg'),
};

// "pens" parent category: each product is a different type, mapped individually by name.
const PARENT_IMAGE_BY_PRODUCT = {
  'product-pn-001': IMG('classic-ballpoint.jpg'), // Classic Promo Ballpoint
  'product-pn-002': IMG('twist-ballpoint.jpg'), // Twist Ballpoint Pen
  'product-pn-003': IMG('gel-pens.jpg'), // Soft-Grip Gel Pen
  'product-pn-004': IMG('eco-friendly-pens.jpg'), // Eco-Friendly Bamboo Pen
  'product-pn-005': IMG('rollerball-pens.jpg'), // Metal Rollerball Pen
  'product-pn-006': IMG('executive-gift-pens.jpg'), // Executive Gift Pen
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
      { slug: 'pens', 'products.id': productId },
      { $set: { 'products.$.imageUrl': imageUrl } },
    );
    console.log(`pens/${productId} -> ${imageUrl}  (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
