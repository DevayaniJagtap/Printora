#!/usr/bin/env node
/**
 * Printora — Point every Stationery product's imageUrl at local files in
 * public/images/stationery/, replacing the remaining external Pexels URLs.
 * Covers the 14 Stationery sub-categories (Letterheads, Envelopes, Notepads,
 * etc.) plus the "stationery" parent category's own 6 products. Products
 * are mapped to a local image by name; all SKU variants within a
 * sub-category share one representative photo (same as real catalog
 * photography). Visiting Cards (also under Stationery) already has its own
 * dedicated image set from an earlier fix and is not touched here.
 *
 * Only imageUrl is written — no other field.
 *
 * Run: node scripts/update-stationery-images.mjs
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

const IMG = (name) => `/images/stationery/${name}`;

// Sub-categories: every product in the category shares one image.
const IMAGE_BY_CATEGORY = {
  'branded-notebooks': IMG('notebook.jpg'),
  'compliment-slips': IMG('memo-pad.jpg'),
  'desk-calendars': IMG('desk-calendar.jpg'),
  'desk-planners': IMG('planner.jpg'),
  envelopes: IMG('envelope.jpg'),
  'file-folders': IMG('file-folder.jpg'),
  'hardcover-diaries': IMG('diary.jpg'),
  letterheads: IMG('letterhead.jpg'),
  notepads: IMG('notepad.jpg'),
  'pocket-planners': IMG('planner.jpg'),
  'presentation-folders': IMG('office-folder.jpg'),
  'report-covers': IMG('folder.jpg'),
  'spiral-notepads': IMG('spiral-notebook.jpg'),
  'wall-calendars': IMG('wall-calendar.jpg'),
};

// "stationery" parent category: each product is a different type, mapped individually by name.
const STATIONERY_PARENT_IMAGE_BY_PRODUCT = {
  'product-st-001': IMG('notebook.jpg'), // Branded A5 Notebook
  'product-st-002': IMG('letterhead.jpg'), // Custom Letterhead (500 Sheets)
  'product-st-003': IMG('spiral-notebook.jpg'), // Spiral Desk Notepad
  'product-st-004': IMG('wall-calendar.jpg'), // Custom Wall Calendar 2026
  'product-st-005': IMG('office-folder.jpg'), // Presentation Folder
  'product-st-006': IMG('diary.jpg'), // Hardcover Branded Diary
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

  for (const [productId, imageUrl] of Object.entries(STATIONERY_PARENT_IMAGE_BY_PRODUCT)) {
    const result = await categories.updateOne(
      { slug: 'stationery', 'products.id': productId },
      { $set: { 'products.$.imageUrl': imageUrl } },
    );
    console.log(`stationery/${productId} -> ${imageUrl}  (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
