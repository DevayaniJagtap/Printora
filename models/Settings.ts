import mongoose, { Schema, type Document, type Model } from 'mongoose';

/**
 * Singleton document — always read/written via { key: 'site' }. Holds
 * admin-configurable site settings. Not yet consumed by the live
 * checkout/customer flow (currency, delivery charges and tax there are
 * still computed in lib/checkout.ts) — wiring this in would touch
 * customer-facing code, which is out of scope for the admin panel work.
 */
export interface SettingsDocument extends Document {
  key: string;
  websiteName: string;
  contactEmail: string;
  supportNumber: string;
  currency: string;
  deliveryCharges: number;
  taxPercentage: number;
  updatedAt: string;
}

const settingsSchema = new Schema<SettingsDocument>({
  key: { type: String, required: true, unique: true, default: 'site' },
  websiteName: { type: String, required: true, default: 'Printora' },
  contactEmail: { type: String, required: true, default: '' },
  supportNumber: { type: String, required: true, default: '' },
  currency: { type: String, required: true, default: 'INR' },
  deliveryCharges: { type: Number, required: true, default: 0 },
  taxPercentage: { type: Number, required: true, default: 0 },
  updatedAt: { type: String, required: true },
});

export const Settings: Model<SettingsDocument> =
  mongoose.models.Settings ?? mongoose.model<SettingsDocument>('Settings', settingsSchema);
