import { Schema } from 'mongoose';

/* ─────────────────────────────────────────────────────────────
   Reusable embedded sub-schemas — shared by Cart, Favorite, and
   Order (which snapshots items/address/payment at purchase time)
   so field definitions live in exactly one place.
   ───────────────────────────────────────────────────────────── */

export const cartItemSchema = new Schema(
  {
    cartId: { type: String, required: true },
    productId: { type: String, required: true },
    slug: { type: String, required: true },
    category: { type: String, required: true },
    productName: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    image: { type: String, required: true },
    route: { type: String, required: true },
    customization: { type: Schema.Types.Mixed, default: {} },
    uploadedFiles: { type: Schema.Types.Mixed, default: {} },
    deliveryOption: { type: String, required: true },
    createdAt: { type: String, required: true },
  },
  {
    _id: false,
    // Mongoose's default `minimize: true` strips empty-object fields (`{}`)
    // before saving. Most cart items legitimately have no customization
    // and/or no uploaded files — losing those keys entirely turns them into
    // `undefined` on read, which crashes any `Object.entries(item.x)` call.
    minimize: false,
  },
);

export const favouriteItemSchema = new Schema(
  {
    id: { type: String, required: true },
    slug: { type: String, required: true },
    name: { type: String, required: true },
    imageUrl: { type: String, required: true },
    priceDisplay: { type: String, required: true },
    category: { type: String, required: true },
    route: { type: String, required: true },
  },
  { _id: false },
);

export const addressFieldsSchema = new Schema(
  {
    addressId: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    company: { type: String },
    addressLine1: { type: String, required: true },
    addressLine2: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, required: true },
    pincode: { type: String, required: true },
    addressType: { type: String, enum: ['Home', 'Office', 'Other'], required: true },
    isDefault: { type: Boolean, default: false },
    createdAt: { type: String, required: true },
  },
  { _id: false },
);

export const paymentFieldsSchema = new Schema(
  {
    method: { type: String, enum: ['upi', 'credit-card', 'debit-card', 'net-banking', 'cod'], required: true },
    cardHolder: { type: String },
    cardNumberMasked: { type: String },
    expiry: { type: String },
    upiId: { type: String },
    bankName: { type: String },
    updatedAt: { type: String, required: true },
  },
  { _id: false },
);

export const recentlyViewedItemSchema = new Schema(
  {
    productId: { type: String, required: true },
    slug: { type: String, required: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    route: { type: String, required: true },
    viewedAt: { type: String, required: true },
  },
  { _id: false },
);
