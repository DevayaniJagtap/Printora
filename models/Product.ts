import mongoose, { Schema, type Document, type Model } from 'mongoose';

/* ─────────────────────────────────────────────────────────────
   Printora – standalone Product collection
   Additive: the frontend continues reading products embedded in
   their parent Category document (Category.products[], via
   actions/catalog.ts) exactly as before — nothing here changes
   that. This collection exists so every product also has its own
   top-level document in MongoDB Atlas, denormalized from the same
   source (data/product-pages.json) with a reference back to its
   parent category preserved.

   Note: product `id` (e.g. "product-st-001") is only unique within
   its own category in the source catalog — 20 of 664 ids repeat
   across different categories — so it is indexed but not unique.
   `slug` is unique across the entire catalog and is the real
   business key (it's what every route already looks products up
   by), so that's what carries the unique index here.
   ───────────────────────────────────────────────────────────── */

const productColorSchema = new Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false },
);

export interface ProductDocument extends Document {
  id: string;
  slug: string;
  name: string;
  subtitle?: string;
  description?: string;
  imageUrl: string;
  imageAlt?: string;
  price: number;
  originalPrice?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  badge?: string | null;
  inStock: boolean;
  colors?: { id: string; name: string; value: string }[];
  attributes: Record<string, unknown>;
  customization?: unknown;
  reviewDataSource?: 'demo' | 'verified';
  categoryId: string;
  categorySlug: string;
  categoryLabel: string;
}

const productSchema = new Schema<ProductDocument>(
  {
    id: { type: String, required: true, index: true },
    slug: { type: String, required: true, unique: true },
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
    attributes: { type: Schema.Types.Mixed, default: {} },
    customization: { type: Schema.Types.Mixed },
    reviewDataSource: { type: String, enum: ['demo', 'verified'] },
    // Relationship back to the parent category — preserved from the
    // embedded structure so the standalone document doesn't lose it.
    categoryId: { type: String, required: true, index: true },
    categorySlug: { type: String, required: true, index: true },
    categoryLabel: { type: String, required: true },
  },
  { id: false, minimize: false },
);

export const Product: Model<ProductDocument> =
  mongoose.models.Product ?? mongoose.model<ProductDocument>('Product', productSchema);
