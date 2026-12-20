
const mongoose = require("mongoose");

const productColorSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    value: { type: String, required: true }
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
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
    attributes: { type: mongoose.Schema.Types.Mixed, default: {} },
    customization: mongoose.Schema.Types.Mixed,
    reviewDataSource: {
      type: String,
      enum: ["demo", "verified"]
    },
    categoryId: { type: String, required: true, index: true },
    categorySlug: { type: String, required: true, index: true },
    categoryLabel: { type: String, required: true }
  },
  { id: false, minimize: false }
);

module.exports =
  mongoose.models.Product ||
  mongoose.model("Product", productSchema);
