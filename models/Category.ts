import mongoose, { Schema, type Document, type Model } from 'mongoose';

/* ─────────────────────────────────────────────────────────────
   Printora – Category / Product catalog
   Mirrors types/category-page.ts exactly. Products live embedded
   inside their parent category (as the JSON catalog and every
   consumer already expect `category.products[]`), with a proper
   typed sub-schema of their own. The long tail of purely
   presentational, deeply-nested display sections (hero, features,
   testimonials, etc.) use Mixed — they're never queried or
   filtered by field, just read whole and handed to display
   components, so hand-modeling every nested shape would add
   Mongoose schema maintenance for zero functional benefit.
   ───────────────────────────────────────────────────────────── */

const productColorSchema = new Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false },
);

const categoryProductSchema = new Schema(
  {
    id: { type: String, required: true },
    slug: { type: String },
    name: { type: String, required: true },
    subtitle: { type: String },
    description: { type: String },
    imageUrl: { type: String, required: true },
    imageAlt: { type: String },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    currency: { type: String, required: true },
    rating: { type: Number, required: true },
    reviewCount: { type: Number, required: true },
    badge: { type: String, default: null },
    inStock: { type: Boolean, required: true },
    colors: { type: [productColorSchema], default: undefined },
    // Free-form filterable key/value bag (string or string[] per key) — the
    // set of keys differs per product line, so Mixed is the correct fit.
    attributes: { type: Schema.Types.Mixed, default: {} },
    // ProductCustomization — a large, mostly-optional bag of arrays/strings/
    // booleans describing the customizer's option groups for this product.
    customization: { type: Schema.Types.Mixed },
    reviewDataSource: { type: String, enum: ['demo', 'verified'] },
    // Admin enable/disable toggle — customer-facing reads (actions/catalog.ts)
    // exclude any product where this is exactly `false`. Missing (existing
    // products predating this field) counts as active.
    active: { type: Boolean, default: true },
    // Drives the homepage "Most Popular Products" ranking (sorted desc).
    soldCount: { type: Number, default: 0 },
    // Drives the homepage "Trending Products" ranking (sorted desc, newest first).
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false, minimize: false },
);

const filterOptionSchema = new Schema(
  {
    id: { type: String, required: true },
    label: { type: String, required: true },
    value: { type: String, required: true },
    count: { type: Number },
  },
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
  {
    id: { type: String, required: true },
    label: { type: String, required: true },
    href: { type: String, required: true },
  },
  { _id: false },
);

const faqItemSchema = new Schema(
  {
    id: { type: String, required: true },
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { _id: false },
);

export interface CategoryDocument extends Document {
  id: string;
  slug: string;
  categoryType: string;
  meta: { title: string; description: string };
  breadcrumb: { id: string; label: string; href: string }[];
  hero: unknown;
  reviewSummary?: unknown;
  sidebarSections?: unknown;
  filters: unknown[];
  products: unknown[];
  descriptionSection?: unknown;
  availableOptions?: unknown;
  features?: unknown;
  businessCollections?: unknown;
  printingMethods?: unknown;
  colorPalette?: unknown;
  sizeGuide?: unknown;
  testimonials?: unknown;
  brandSlider?: unknown;
  faqs: { id: string; question: string; answer: string }[];
  cta?: unknown;
  seoSections?: unknown;
}

const categorySchema = new Schema<CategoryDocument>(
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
    reviewSummary: { type: Schema.Types.Mixed },
    sidebarSections: { type: Schema.Types.Mixed },

    filters: { type: [filterDefinitionSchema], default: [] },
    products: { type: [categoryProductSchema], default: [] },

    descriptionSection: { type: Schema.Types.Mixed },
    availableOptions: { type: Schema.Types.Mixed },
    features: { type: Schema.Types.Mixed },
    businessCollections: { type: Schema.Types.Mixed },
    printingMethods: { type: Schema.Types.Mixed },
    colorPalette: { type: Schema.Types.Mixed },
    sizeGuide: { type: Schema.Types.Mixed },
    testimonials: { type: Schema.Types.Mixed },
    brandSlider: { type: Schema.Types.Mixed },
    faqs: { type: [faqItemSchema], default: [] },
    cta: { type: Schema.Types.Mixed },
    seoSections: { type: Schema.Types.Mixed },
  },
  {
    // We already have a meaningful business-key `id` field (e.g.
    // "category-polo-t-shirts") — disable Mongoose's automatic `id`
    // virtual (which would otherwise shadow it with `_id.toString()`).
    id: false,
    minimize: false,
  },
);

export const Category: Model<CategoryDocument> =
  mongoose.models.Category ?? mongoose.model<CategoryDocument>('Category', categorySchema);
