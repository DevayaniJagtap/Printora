#!/usr/bin/env node
/**
 * Printora — Point every Drinkware product's imageUrl at local files in
 * public/images/drinkware/, replacing the remaining external Pexels URLs.
 * Covers all 10 Drinkware sub-categories (40 products, one shared image
 * per category, per the exact mapping given) plus the "drinkware" parent
 * category's own 6 curated products (mapped individually by name,
 * reusing the same files). Only imageUrl is written — no other field.
 *
 * Run: node scripts/update-drinkware-images.mjs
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

const IMG = (name) => `/images/drinkware/${name}`;

// Sub-categories: exact mapping as given, every product in the category shares one image.
const IMAGE_BY_CATEGORY = {
  'ceramic-mugs': IMG('ceramic-mugs.jpg'),
  'magic-mugs': IMG('magic-colour-mugs.jpg'),
  'travel-mugs': IMG('travel-mugs.jpg'),
  'enamel-mugs': IMG('enamel-mugs.jpg'),
  'steel-bottles': IMG('stainless-steel-bottles.jpg'),
  'sports-bottles': IMG('plastic-sports-bottles.jpg'),
  'infuser-bottles': IMG('infuser-bottles.jpg'),
  'vacuum-flasks': IMG('vacuum-flasks.jpg'),
  tumblers: IMG('tumblers.jpg'),
  'sippy-cups': IMG('sippy-cups.jpg'),
};

// "drinkware" parent category: each product is a different type, mapped individually by name.
const PARENT_IMAGE_BY_PRODUCT = {
  'product-dw-001': IMG('ceramic-mugs.jpg'), // Classic Ceramic Coffee Mug
  'product-dw-002': IMG('magic-colour-mugs.jpg'), // Magic Colour-Change Mug
  'product-dw-003': IMG('stainless-steel-bottles.jpg'), // Insulated Steel Bottle
  'product-dw-004': IMG('plastic-sports-bottles.jpg'), // Slim Sports Bottle
  'product-dw-005': IMG('vacuum-flasks.jpg'), // Executive Vacuum Flask
  'product-dw-006': IMG('tumblers.jpg'), // Branded Travel Tumbler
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
      { slug: 'drinkware', 'products.id': productId },
      { $set: { 'products.$.imageUrl': imageUrl } },
    );
    console.log(`drinkware/${productId} -> ${imageUrl}  (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
