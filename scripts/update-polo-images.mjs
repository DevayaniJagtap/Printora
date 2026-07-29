#!/usr/bin/env node
/**
 * Printora — Point every Polo T-Shirts mega-nav product's imageUrl at
 * local files in public/images/polo/, replacing the remaining external
 * Pexels URLs (and the previously-assigned /images/clothing-caps-bags/
 * paths, which these categories share with the Clothing, Caps & Bags
 * nav — this pass intentionally supersedes those with the Polo-specific
 * set, per the exact mapping given). Only imageUrl is written — no other
 * field.
 *
 * Categories touched (6 are shared with Clothing, Caps & Bags; 2 —
 * "caps" and "mens-embroidered-dress-shirts" — are unique to this Polo
 * nav and were still on Pexels):
 *   polo-t-shirts, full-sleeve-t-shirts, hoodies, custom-caps,
 *   bucket-hats, corporate-uniforms, mens-embroidered-dress-shirts,
 *   caps (mixed products, mapped individually by name)
 *
 * "Sports Team Kits" and "Staff Uniforms" have no distinct category in
 * MongoDB — their nav links alias to the same polo-t-shirts page — so
 * sports-team-kits.jpg / staff-uniforms.jpg have nothing to attach to.
 *
 * Run: node scripts/update-polo-images.mjs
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

const IMG = (name) => `/images/polo/${name}`;

// Uniform categories: every product in the category shares one image.
const IMAGE_BY_CATEGORY = {
  'polo-t-shirts': IMG('custom-polo-tshirts.jpg'),
  'full-sleeve-t-shirts': IMG('full-sleeve-tshirts.jpg'),
  hoodies: IMG('hoodies.jpg'),
  'custom-caps': IMG('custom-caps.jpg'),
  'bucket-hats': IMG('bucket-hats.jpg'),
  'corporate-uniforms': IMG('corporate-uniforms.jpg'),
  'mens-embroidered-dress-shirts': IMG('embroidered-dress-shirts.jpg'),
};

// "caps" category: mixed cap types curated together — mapped individually by name.
const CAPS_IMAGE_BY_PRODUCT = {
  'product-caps-001': IMG('custom-caps.jpg'), // Classic Baseball Cap
  'product-caps-002': IMG('custom-caps.jpg'), // Trucker Mesh Cap
  'product-caps-003': IMG('embroidered-caps.jpg'), // Corporate Embroidered Cap
  'product-caps-004': IMG('bucket-hats.jpg'), // Bucket Hat
  'product-caps-005': IMG('custom-caps.jpg'), // Sports Performance Cap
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

  for (const [productId, imageUrl] of Object.entries(CAPS_IMAGE_BY_PRODUCT)) {
    const result = await categories.updateOne(
      { slug: 'caps', 'products.id': productId },
      { $set: { 'products.$.imageUrl': imageUrl } },
    );
    console.log(`caps/${productId} -> ${imageUrl}  (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
