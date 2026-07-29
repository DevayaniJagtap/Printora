#!/usr/bin/env node
/**
 * Printora — Point every Labels & Packaging product's imageUrl at local
 * files in public/images/labels-and-packaging/, replacing the remaining
 * external Pexels URLs. Covers all 15 sub-categories (60 products, one
 * shared image per category, per the exact mapping given) plus the
 * "labels-packaging" parent category's own 6 curated products (mapped
 * individually by name, reusing the same files). Only imageUrl is
 * written — no other field.
 *
 * Run: node scripts/update-labels-and-packaging-images.mjs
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

const IMG = (name) => `/images/labels-and-packaging/${name}`;

// Sub-categories: exact mapping as given, every product in the category shares one image.
const IMAGE_BY_CATEGORY = {
  'product-labels': IMG('product-labels.jpg'),
  'address-labels': IMG('address-labels.jpg'),
  'qr-code-labels': IMG('qr-code-labels.jpg'),
  'roll-labels': IMG('roll-labels.jpg'),
  'die-cut-stickers': IMG('die-cut-stickers.jpg'),
  'circle-stickers': IMG('circle-stickers.jpg'),
  'square-stickers': IMG('square-stickers.jpg'),
  'holographic-stickers': IMG('holographic-stickers.jpg'),
  'custom-boxes': IMG('custom-boxes.jpg'),
  'paper-bags': IMG('paper-bags.jpg'),
  'mailer-envelopes': IMG('mailer-envelopes.jpg'),
  'tissue-paper': IMG('tissue-paper.jpg'),
  'hang-tags': IMG('hang-tags.jpg'),
  'wax-seals': IMG('wax-seals.jpg'),
  'kraft-labels': IMG('kraft-labels.jpg'),
};

// "labels-packaging" parent category: each product is a different type, mapped individually by name.
const PARENT_IMAGE_BY_PRODUCT = {
  'product-lp-001': IMG('product-labels.jpg'), // Product Label Roll (250 labels)
  'product-lp-002': IMG('die-cut-stickers.jpg'), // Die-Cut Stickers (100 pcs)
  'product-lp-003': IMG('custom-boxes.jpg'), // Custom Kraft Box (50 pcs)
  'product-lp-004': IMG('paper-bags.jpg'), // Paper Carry Bag (50 pcs)
  'product-lp-005': IMG('holographic-stickers.jpg'), // Holographic Circle Stickers (100 pcs)
  'product-lp-006': IMG('mailer-envelopes.jpg'), // Mailer Envelope Set (25 pcs)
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
      { slug: 'labels-packaging', 'products.id': productId },
      { $set: { 'products.$.imageUrl': imageUrl } },
    );
    console.log(`labels-packaging/${productId} -> ${imageUrl}  (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
