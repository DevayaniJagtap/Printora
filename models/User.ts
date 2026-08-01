import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface UserDocument extends Document {
  firstName: string;
  lastName: string;
  email: string;
  /** Not collected by any OAuth provider, so optional — required only for the email/password signup form. */
  mobile?: string;

  /** Set only for admin accounts, created via the dedicated Admin Registration flow. */
  username?: string;

  /** bcrypt hash — never the plaintext password. Absent for OAuth-only accounts (see signIn()'s guard in actions/user.ts). */
  password?: string;

  /** User role */
  role: 'user' | 'admin';

  /** Disabled accounts are blocked from signing in (checked in actions/user.ts's signIn()). */
  disabled: boolean;

  createdAt: string;

  /** Set only while a "forgot password" reset link is outstanding. */
  resetToken?: string;
  resetTokenExpiresAt?: string;

  /** How this account was created — drives the "use Google sign-in instead" message on the credentials form. */
  provider: 'credentials' | 'google' | 'microsoft' | 'apple';
  /** The provider's own stable user id (OAuth `account.providerAccountId`) — absent for credentials accounts. */
  providerAccountId?: string;
  /** Avatar URL from the OAuth provider, shown in the header instead of the initials placeholder. */
  image?: string;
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
  },

  username: {
    type: String,
  },

  password: {
    type: String,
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

  provider: {
    type: String,
    enum: ['credentials', 'google', 'microsoft', 'apple'],
    default: 'credentials',
    required: true,
  },

  providerAccountId: {
    type: String,
  },

  image: {
    type: String,
  },
});

export const User: Model<UserDocument> =
  mongoose.models.User ??
  mongoose.model<UserDocument>('User', userSchema);