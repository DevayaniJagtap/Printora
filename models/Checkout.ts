import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';

export interface CheckoutDocument extends Document {
  userId: Types.ObjectId;
  couponCode?: string;
  giftNote?: string;
  selectedAddressId?: string;
  updatedAt: string;
}

const checkoutSchema = new Schema<CheckoutDocument>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  couponCode: { type: String },
  giftNote: { type: String },
  selectedAddressId: { type: String },
  updatedAt: { type: String, required: true },
});

export const Checkout: Model<CheckoutDocument> =
  mongoose.models.Checkout ?? mongoose.model<CheckoutDocument>('Checkout', checkoutSchema);
