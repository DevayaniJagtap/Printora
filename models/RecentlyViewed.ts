import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';
import { recentlyViewedItemSchema } from './schemas';
import type { RecentlyViewedItem } from '@/lib/recentlyViewed';

export interface RecentlyViewedDocument extends Document {
  userId: Types.ObjectId;
  items: RecentlyViewedItem[];
}

const recentlyViewedSchema = new Schema<RecentlyViewedDocument>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items: { type: [recentlyViewedItemSchema], default: [] },
});

export const RecentlyViewed: Model<RecentlyViewedDocument> =
  mongoose.models.RecentlyViewed ?? mongoose.model<RecentlyViewedDocument>('RecentlyViewed', recentlyViewedSchema);
