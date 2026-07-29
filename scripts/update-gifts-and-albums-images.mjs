#!/usr/bin/env node
/**
 * Printora — Point every Gifts & Albums product's imageUrl at local files
 * in public/images/gifts-and-albums/, replacing the remaining external
 * Pexels URLs. Covers all 11 sub-categories (45 products, one shared image
 * per category, per the exact mapping given) plus the "gifts" parent
 * category's own 6 curated products (mapped individually by name, reusing
 * the same files). Only imageUrl is written — no other field.
 *
 * Run: node scripts/update-gifts-and-albums-images.mjs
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

const IMG = (name) => `/images/gifts-and-albums/${name}`;

// Sub-categories: exact mapping as given, every product in the category shares one image.
const IMAGE_BY_CATEGORY = {
  'gift-sets': IMG('gift-sets.jpg'),
  'branded-merchandise': IMG('branded-merchandise.jpg'),
  trophies: IMG('award-trophies.jpg'),
  'desk-accessories': IMG('desk-accessories.jpg'),
  'photo-albums': IMG('photo-albums.jpg'),
  'canvas-prints': IMG('canvas-prints.jpg'),
  'photo-mugs': IMG('photo-mugs.jpg'),
  'photo-books': IMG('photo-books.jpg'),
  'festive-packaging': IMG('festive-packaging.jpg'),
  'greeting-cards': IMG('greeting-cards.jpg'),
  'event-giveaways': IMG('event-giveaways.jpg'),
};

// "gifts" parent category: each product is a different type, mapped individually by name.
const PARENT_IMAGE_BY_PRODUCT = {
  'product-gi-001': IMG('gift-sets.jpg'), // Executive Corporate Gift Set
  'product-gi-002': IMG('award-trophies.jpg'), // Branded Trophy with Plaque
  'product-gi-003': IMG('photo-albums.jpg'), // Personalised Photo Album
  'product-gi-004': IMG('desk-accessories.jpg'), // Premium Desk Accessory Set
  'product-gi-005': IMG('canvas-prints.jpg'), // Custom Canvas Print
  'product-gi-006': IMG('festive-packaging.jpg'), // Festive Hamper Box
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
      { slug: 'gifts', 'products.id': productId },
      { $set: { 'products.$.imageUrl': imageUrl } },
    );
    console.log(`gifts/${productId} -> ${imageUrl}  (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
