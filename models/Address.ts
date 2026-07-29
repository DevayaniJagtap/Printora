import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';
import type { AddressType } from '@/types/address';

export interface AddressDocument extends Document {
  userId: Types.ObjectId;
  addressId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  addressType: AddressType;
  isDefault: boolean;
  createdAt: string;
}

const addressSchema = new Schema<AddressDocument>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  addressId: { type: String, required: true, unique: true },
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
});

export const Address: Model<AddressDocument> =
  mongoose.models.Address ?? mongoose.model<AddressDocument>('Address', addressSchema);
