import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';

export const ACTIVITY_ACTIONS = [
  'product_added',
  'product_edited',
  'product_deleted',
  'order_status_updated',
  'user_role_changed',
] as const;
export type ActivityAction = (typeof ACTIVITY_ACTIONS)[number];

export interface ActivityLogDocument extends Document {
  actorId: Types.ObjectId;
  actorName: string;
  action: ActivityAction;
  /** Human-readable label for the affected record — product name, order ID, user email, etc. */
  targetLabel: string;
  /** Optional extra context, e.g. "placed → confirmed" or "user → admin". */
  details?: string;
  createdAt: string;
}

const activityLogSchema = new Schema<ActivityLogDocument>({
  actorId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  actorName: { type: String, required: true },
  action: { type: String, enum: ACTIVITY_ACTIONS, required: true, index: true },
  targetLabel: { type: String, required: true },
  details: { type: String },
  createdAt: { type: String, required: true, index: true },
});

export const ActivityLog: Model<ActivityLogDocument> =
  mongoose.models.ActivityLog ?? mongoose.model<ActivityLogDocument>('ActivityLog', activityLogSchema);
