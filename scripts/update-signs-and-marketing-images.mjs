#!/usr/bin/env node
/**
 * Printora — Point every Signs & Marketing product's imageUrl at local
 * files in public/images/signs-and-marketing/, replacing the remaining
 * external Pexels URLs. Covers all 15 sub-categories (60 products, one
 * shared image per category) plus the "signs-marketing" parent category's
 * own 7 curated products (mapped individually by name, reusing the same
 * files). Only imageUrl is written — no other field.
 *
 * Run: node scripts/update-signs-and-marketing-images.mjs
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

const IMG = (name) => `/images/signs-and-marketing/${name}`;

// Sub-categories: every product in the category shares one image.
const IMAGE_BY_CATEGORY = {
  flyers: IMG('flyers.jpg'),
  brochures: IMG('brochures.jpg'),
  posters: IMG('posters.jpg'),
  leaflets: IMG('leaflets.jpg'),
  'roll-up-banners': IMG('roll-up-banner.jpg'),
  'flex-banners': IMG('flex-banner.jpg'),
  standees: IMG('standee.jpg'),
  'table-tents': IMG('table-tent.jpg'),
  'foam-board-signs': IMG('foam-board-sign.jpg'),
  'acrylic-signs': IMG('acrylic-sign.jpg'),
  'directional-signs': IMG('directional-sign.jpg'),
  'window-graphics': IMG('window-graphics.jpg'),
  'outdoor-banners': IMG('outdoor-banner.jpg'),
  'flags-feather-flags': IMG('feather-flag.jpg'),
  'yard-signs': IMG('yard-sign.jpg'),
};

// "signs-marketing" parent category: each product is a different type, mapped individually by name.
const PARENT_IMAGE_BY_PRODUCT = {
  'product-sm-001': IMG('roll-up-banner.jpg'), // Roll-Up Banner Stand
  'product-sm-002': IMG('flex-banner.jpg'), // Outdoor Flex Banner
  'product-sm-003': IMG('flyers.jpg'), // A3 Flyer Pack
  'product-sm-004': IMG('brochures.jpg'), // Tri-Fold Brochure
  'product-sm-005': IMG('foam-board-sign.jpg'), // Foam Board Sign
  'product-sm-006': IMG('acrylic-sign.jpg'), // Acrylic Name Board
  'product-sm-007': IMG('posters.jpg'), // Custom A2 Poster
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
      { slug: 'signs-marketing', 'products.id': productId },
      { $set: { 'products.$.imageUrl': imageUrl } },
    );
    console.log(`signs-marketing/${productId} -> ${imageUrl}  (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
