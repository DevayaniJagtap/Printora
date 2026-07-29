#!/usr/bin/env node
/**
 * Printora — Sets `customization` on every Single Fold Umbrellas product so
 * the standard /customize/[slug] page (UniversalCustomizer) renders the
 * umbrella-specific filters that used to live on the now-deleted dedicated
 * /products/single-fold-umbrellas page:
 *   - Customization Technology: Full Color Print / Single Color Print (Bulk Orders)
 *   - Print Options (via optionGroups): Single Panel / Alternate Panels / All Panels
 *   - Canopy Colour: already covered by each product's existing `colors` field —
 *     colorLabel just relabels the generic "Colour" swatch heading.
 *   - Quantity: 12 (MOQ) / 25 / 50 / 100 / 250
 * Single Fold Umbrellas ONLY — no other category is touched.
 *
 * Run: node scripts/add-single-fold-umbrella-customization.mjs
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

const customization = {
  enabled: true,
  technologies: ['Full Color Print', 'Single Color Print (Bulk Orders)'],
  optionGroups: [
    { key: 'printCoverage', label: 'Print Options', values: ['Single Panel', 'Alternate Panels', 'All Panels'] },
  ],
  colorLabel: 'Canopy Colour',
  quantities: [12, 25, 50, 100, 250],
  allowImageUpload: true,
};

async function main() {
  const uri = loadMongoUri();
  await mongoose.connect(uri);
  console.log('Connected to MongoDB.');

  const categories = mongoose.connection.collection('categories');

  const result = await categories.updateOne(
    { slug: 'single-fold-umbrellas' },
    { $set: { 'products.$[].customization': customization } },
  );
  console.log(`single-fold-umbrellas -> customization set on all products (matched ${result.matchedCount}, modified ${result.modifiedCount})`);

  const after = await categories.findOne({ slug: 'single-fold-umbrellas' }, { projection: { 'products.id': 1, 'products.name': 1, 'products.customization': 1 } });
  for (const p of after.products) {
    console.log(` - ${p.id} (${p.name}): customization.enabled=${p.customization?.enabled}`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
