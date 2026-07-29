import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';
import { addressFieldsSchema, cartItemSchema, paymentFieldsSchema } from './schemas';
import type { CartItem } from '@/lib/cart';
import type { Address } from '@/types/address';
import type { PaymentInfo } from '@/types/payment';

export const ORDER_STATUSES = ['placed', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const PAYMENT_STATUSES = ['pending', 'paid', 'failed', 'refunded'] as const;
export type OrderPaymentStatus = (typeof PAYMENT_STATUSES)[number];

export interface OrderDocument extends Document {
  userId: Types.ObjectId;
  orderId: string;
  orderDate: string;
  estimatedDelivery: string;
  items: CartItem[];
  address: Address;
  payment: PaymentInfo;
  couponCode?: string;
  giftNote?: string;
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  couponLabel?: string;
  grandTotal: number;
  status: OrderStatus;
  /** Separate from `status` (fulfillment) — reflects whether the order's payment was actually collected. COD orders start `pending`; every other method is mock-confirmed as `paid` at checkout, matching this project's no-real-gateway payment flow. */
  paymentStatus: OrderPaymentStatus;
}

const orderSchema = new Schema<OrderDocument>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  orderId: { type: String, required: true, unique: true },
  orderDate: { type: String, required: true, index: true },
  estimatedDelivery: { type: String, required: true },
  items: { type: [cartItemSchema], required: true },
  address: { type: addressFieldsSchema, required: true },
  payment: { type: paymentFieldsSchema, required: true },
  couponCode: { type: String },
  giftNote: { type: String },
  subtotal: { type: Number, required: true },
  shipping: { type: Number, required: true },
  tax: { type: Number, required: true },
  discount: { type: Number, required: true },
  couponLabel: { type: String },
  grandTotal: { type: Number, required: true },
  status: { type: String, enum: ORDER_STATUSES, default: 'placed', index: true },
  paymentStatus: { type: String, enum: PAYMENT_STATUSES, default: 'paid', index: true },
});

export const Order: Model<OrderDocument> = mongoose.models.Order ?? mongoose.model<OrderDocument>('Order', orderSchema);
