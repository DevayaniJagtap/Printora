import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';
import { cartItemSchema } from './schemas';
import type { CartItem } from '@/lib/cart';

export interface CartDocument extends Document {
  userId: Types.ObjectId;
  items: CartItem[];
}

const cartSchema = new Schema<CartDocument>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items: { type: [cartItemSchema], default: [] },
});

export const Cart: Model<CartDocument> = mongoose.models.Cart ?? mongoose.model<CartDocument>('Cart', cartSchema);
