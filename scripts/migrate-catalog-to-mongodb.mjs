#!/usr/bin/env node
/**
 * Printora — Catalog migration: data/product-pages.json -> MongoDB
 * Run: node scripts/migrate-catalog-to-mongodb.mjs
 *
 * One-time (but safely re-runnable/idempotent) migration that loads the
 * universal product catalog JSON and writes it to two collections:
 *   - `categories` — one document per category, upserted by `slug`.
 *     Mirrors models/Category.ts. Products stay embedded here too
 *     (Category.products[]) because that's what the frontend actually
 *     reads via actions/catalog.ts — this script does not change that.
 *   - `products`   — one document per product, upserted by `slug`
 *     (the one globally-unique product key in the source catalog — 20 of
 *     664 product `id`s repeat across different categories). Mirrors
 *     models/Product.ts. Additive: nothing currently reads from this
 *     collection, it exists so every product also has its own top-level
 *     document in Atlas, with categoryId/categorySlug/categoryLabel
 *     preserved as a reference back to its parent.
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

// Schemas mirror models/Category.ts and models/Product.ts exactly.
const { Schema } = mongoose;

const productColorSchema = new Schema(
  { id: String, name: String, value: String },
  { _id: false },
);

const categoryProductSchema = new Schema(
  {
    id: { type: String, required: true },
    slug: String,
    name: { type: String, required: true },
    subtitle: String,
    description: String,
    imageUrl: { type: String, required: true },
    imageAlt: String,
    price: { type: Number, required: true },
    originalPrice: Number,
    currency: { type: String, required: true },
    rating: { type: Number, required: true },
    reviewCount: { type: Number, required: true },
    badge: { type: String, default: null },
    inStock: { type: Boolean, required: true },
    colors: { type: [productColorSchema], default: undefined },
    attributes: { type: Schema.Types.Mixed, default: {} },
    customization: Schema.Types.Mixed,
    reviewDataSource: { type: String, enum: ['demo', 'verified'] },
  },
  { _id: false, minimize: false },
);

const filterOptionSchema = new Schema(
  { id: { type: String, required: true }, label: { type: String, required: true }, value: { type: String, required: true }, count: Number },
  { _id: false },
);

const filterDefinitionSchema = new Schema(
  {
    id: { type: String, required: true },
    key: { type: String, required: true },
    label: { type: String, required: true },
    type: { type: String, enum: ['checkbox', 'radio', 'size'], required: true },
    options: { type: [filterOptionSchema], default: [] },
  },
  { _id: false },
);

const breadcrumbItemSchema = new Schema(
  { id: { type: String, required: true }, label: { type: String, required: true }, href: { type: String, required: true } },
  { _id: false },
);

const faqItemSchema = new Schema(
  { id: { type: String, required: true }, question: { type: String, required: true }, answer: { type: String, required: true } },
  { _id: false },
);

const categorySchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true, index: true },
    categoryType: { type: String, required: true },
    meta: {
      title: { type: String, required: true },
      description: { type: String, required: true },
    },
    breadcrumb: { type: [breadcrumbItemSchema], default: [] },
    hero: { type: Schema.Types.Mixed, required: true },
    reviewSummary: Schema.Types.Mixed,
    sidebarSections: Schema.Types.Mixed,
    filters: { type: [filterDefinitionSchema], default: [] },
    products: { type: [categoryProductSchema], default: [] },
    descriptionSection: Schema.Types.Mixed,
    availableOptions: Schema.Types.Mixed,
    features: Schema.Types.Mixed,
    businessCollections: Schema.Types.Mixed,
    printingMethods: Schema.Types.Mixed,
    colorPalette: Schema.Types.Mixed,
    sizeGuide: Schema.Types.Mixed,
    testimonials: Schema.Types.Mixed,
    brandSlider: Schema.Types.Mixed,
    faqs: { type: [faqItemSchema], default: [] },
    cta: Schema.Types.Mixed,
    seoSections: Schema.Types.Mixed,
  },
  { id: false, minimize: false },
);

const productSchema = new Schema(
  {
    id: { type: String, required: true, index: true },
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    subtitle: String,
    description: String,
    imageUrl: { type: String, required: true },
    imageAlt: String,
    price: { type: Number, required: true },
    originalPrice: Number,
    currency: { type: String, required: true },
    rating: { type: Number, required: true },
    reviewCount: { type: Number, required: true },
    badge: { type: String, default: null },
    inStock: { type: Boolean, required: true },
    colors: { type: [productColorSchema], default: undefined },
    attributes: { type: Schema.Types.Mixed, default: {} },
    customization: Schema.Types.Mixed,
    reviewDataSource: { type: String, enum: ['demo', 'verified'] },
    categoryId: { type: String, required: true, index: true },
    categorySlug: { type: String, required: true, index: true },
    categoryLabel: { type: String, required: true },
  },
  { id: false, minimize: false },
);

const Category = mongoose.models.Category ?? mongoose.model('Category', categorySchema);
const Product = mongoose.models.Product ?? mongoose.model('Product', productSchema);

async function main() {
  const uri = loadMongoUri();
  await mongoose.connect(uri);
  console.log('Connected to MongoDB.');

  const raw = readFileSync(resolve(ROOT, 'data/product-pages.json'), 'utf-8');
  const { categories } = JSON.parse(raw);
  console.log(`Loaded ${categories.length} categories from data/product-pages.json.`);

  // ── Products (standalone collection, additive) ──────────────────────
  // Built FIRST, from the untouched parsed JSON. Mongoose's
  // findOneAndUpdate($set: category) below mutates each category's
  // `products` array elements in place into live EmbeddedDocument
  // instances (their real data moves behind getters on an internal
  // `_doc`, not plain own-enumerable properties). Reading from `category.
  // products` *after* that mutation and spreading it into another $set
  // silently loses any sibling keys added alongside it (Mongoose's own
  // cast logic unwraps `_doc` and drops them) — which is exactly how the
  // previous run of this script produced products with every original
  // field intact but no categoryId/categorySlug/categoryLabel. Building
  // productOps before the category loop runs — from plain JSON data —
  // avoids the mutation entirely.
  const categoryLabelOf = (category) =>
    category.breadcrumb?.[category.breadcrumb.length - 1]?.label ?? category.slug;

  const productOps = [];
  for (const category of categories) {
    const categoryLabel = categoryLabelOf(category);
    for (const product of category.products ?? []) {
      const slug = product.slug ?? product.id;
      // Deep-clone defensively — guarantees a plain object regardless of
      // what else touches `category`/`product` elsewhere in this script.
      const plainProduct = JSON.parse(JSON.stringify(product));
      productOps.push({
        updateOne: {
          filter: { slug },
          update: {
            $set: {
              ...plainProduct,
              slug,
              categoryId: category.id,
              categorySlug: category.slug,
              categoryLabel,
            },
          },
          upsert: true,
        },
      });
    }
  }

  // ── Categories (products stay embedded here — unchanged from before) ──
  let categoriesUpserted = 0;
  for (const category of categories) {
    await Category.findOneAndUpdate(
      { slug: category.slug },
      { $set: category },
      { upsert: true, setDefaultsOnInsert: true },
    );
    categoriesUpserted += 1;
    process.stdout.write(`\r  categories: ${categoriesUpserted}/${categories.length}...`);
  }
  console.log('');

  let productsUpserted = 0;
  if (productOps.length > 0) {
    const result = await Product.bulkWrite(productOps, { ordered: false });
    // matchedCount covers docs that already existed (updated in place); upsertedCount covers new inserts.
    productsUpserted = (result.upsertedCount ?? 0) + (result.matchedCount ?? 0);
  }
  console.log(`  products: ${productOps.length} prepared, ${productsUpserted} written (upserted or matched).`);

  // ── Verification ──────────────────────────────────────────────────
  const categoryCount = await Category.countDocuments();
  const productCount = await Product.countDocuments();
  const collections = await mongoose.connection.db.listCollections().toArray();
  const collectionNames = collections.map((c) => c.name);

  console.log('\n--- Migration summary ---');
  console.log(`✓ Categories inserted: ${categoryCount}`);
  console.log(`✓ Products inserted: ${productCount}`);
  console.log(`✓ 'categories' collection exists in Atlas: ${collectionNames.includes('categories')}`);
  console.log(`✓ 'products' collection exists in Atlas: ${collectionNames.includes('products')}`);

  if (categoryCount !== categories.length) {
    console.warn(`⚠ Expected ${categories.length} categories but found ${categoryCount}.`);
  }
  if (productCount !== productOps.length) {
    console.warn(`⚠ Expected ${productOps.length} products but found ${productCount}.`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
