import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface UserDocument extends Document {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;

  /** Set only for admin accounts, created via the dedicated Admin Registration flow. */
  username?: string;

  /** bcrypt hash — never the plaintext password. */
  password: string;

  /** User role */
  role: 'user' | 'admin';

  /** Disabled accounts are blocked from signing in (checked in actions/user.ts's signIn()). */
  disabled: boolean;

  createdAt: string;

  /** Set only while a "forgot password" reset link is outstanding. */
  resetToken?: string;
  resetTokenExpiresAt?: string;
}

const userSchema = new Schema<UserDocument>({
  firstName: {
    type: String,
    required: true,
  },

  lastName: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },

  mobile: {
    type: String,
    required: true,
  },

  username: {
    type: String,
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
    required: true,
    index: true,
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  createdAt: {
    type: String,
    required: true,
  },

  resetToken: {
    type: String,
  },

  resetTokenExpiresAt: {
    type: String,
  },
});

export const User: Model<UserDocument> =
  mongoose.models.User ??
  mongoose.model<UserDocument>('User', userSchema);