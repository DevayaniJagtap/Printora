import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';
import type { PaymentMethodType } from '@/types/payment';

export interface PaymentDocument extends Document {
  userId: Types.ObjectId;
  method: PaymentMethodType;
  cardHolder?: string;
  cardNumberMasked?: string;
  expiry?: string;
  upiId?: string;
  bankName?: string;
  updatedAt: string;
}

const paymentSchema = new Schema<PaymentDocument>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  method: { type: String, enum: ['upi', 'credit-card', 'debit-card', 'net-banking', 'cod'], required: true },
  cardHolder: { type: String },
  cardNumberMasked: { type: String },
  expiry: { type: String },
  upiId: { type: String },
  bankName: { type: String },
  updatedAt: { type: String, required: true },
});

export const Payment: Model<PaymentDocument> =
  mongoose.models.Payment ?? mongoose.model<PaymentDocument>('Payment', paymentSchema);
