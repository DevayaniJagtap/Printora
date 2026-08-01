'use server';

import bcrypt from 'bcryptjs';
import { dbConnect } from '@/lib/mongodb';
import { User, type UserDocument } from '@/models/User';
import { createSession, deleteSession, getSession, withAuth, type AuthGuarded } from '@/lib/session';
import { isValidEmail, isValidPassword } from '@/lib/auth';
import { isValidMobileNumber, MOBILE_NUMBER_ERROR } from '@/lib/validators';
import type { AuthResult, CurrentUser, SignInInput, SignUpInput } from '@/types/auth';

const RESET_TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutes
const SALT_ROUNDS = 10;

function generateResetTokenString(): string {
  return Array.from({ length: 12 }, () =>
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(Math.random() * 36)],
  ).join('');
}

export async function signUp(input: SignUpInput): Promise<AuthResult<{ userId: string }>> {
  const firstName = input.firstName.trim();
  const lastName = input.lastName.trim();
  const email = input.email.trim().toLowerCase();
  const mobile = input.mobile.trim();

  if (!firstName || !lastName) return { success: false, error: 'First and last name are required.' };
  if (!isValidEmail(email)) return { success: false, error: 'Please enter a valid email address.' };
  if (!isValidMobileNumber(mobile)) return { success: false, error: MOBILE_NUMBER_ERROR };
  if (!isValidPassword(input.password)) return { success: false, error: 'Password must be at least 8 characters.' };
  if (input.password !== input.confirmPassword) return { success: false, error: 'Passwords do not match.' };

  await dbConnect();

  const existing = await User.findOne({ email });
  if (existing) {
    return { success: false, error: 'An account with this email already exists.' };
  }

  const hashedPassword = await bcrypt.hash(input.password, SALT_ROUNDS);
  const user = await User.create({
    firstName,
    lastName,
    email,
    mobile,
    password: hashedPassword,
    createdAt: new Date().toISOString(),
  });

  return { success: true, data: { userId: user._id.toString() } };
}

export async function signIn(input: SignInInput): Promise<AuthResult<CurrentUser>> {
  const email = input.email.trim().toLowerCase();

  await dbConnect();
  const user = await User.findOne({ email });
  if (!user) {
    return { success: false, error: 'Invalid email or password.' };
  }

  if (!user.password) {
    const providerLabel = user.provider.charAt(0).toUpperCase() + user.provider.slice(1);
    return { success: false, error: `This account uses ${providerLabel} sign-in. Please continue with ${providerLabel} instead.` };
  }

  const passwordMatches = await bcrypt.compare(input.password, user.password);
  if (!passwordMatches) {
    return { success: false, error: 'Invalid email or password.' };
  }

  if (user.disabled) {
    return { success: false, error: 'This account has been disabled. Please contact support.' };
  }

  const userId = user._id.toString();
  await createSession(userId, user.role);

  return {
    success: true,
    data: { userId, name: `${user.firstName} ${user.lastName}`, email: user.email, image: user.image, isLoggedIn: true },
  };
}

export async function signOut(): Promise<void> {
  await deleteSession();
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const session = await getSession();
  if (!session) return null;

  await dbConnect();
  const user = await User.findById(session.userId);
  if (!user) return null;

  return {
    userId: user._id.toString(),
    name: `${user.firstName} ${user.lastName}`,
    email: user.email,
    image: user.image,
    isLoggedIn: true,
  };
}

export interface ProfileDetails {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
}

export async function getProfile(): Promise<AuthGuarded<ProfileDetails>> {
  return withAuth(async (userId) => {
    await dbConnect();
    const user = await User.findById(userId);
    if (!user) throw new Error('User not found');
    return { firstName: user.firstName, lastName: user.lastName, email: user.email, mobile: user.mobile ?? '' };
  });
}

export async function updateProfile(
  input: Pick<ProfileDetails, 'firstName' | 'lastName' | 'mobile'>,
): Promise<AuthGuarded<AuthResult<void>>> {
  return withAuth(async (userId): Promise<AuthResult<void>> => {
    const firstName = input.firstName.trim();
    const lastName = input.lastName.trim();
    const mobile = input.mobile.trim();

    if (!firstName || !lastName) return { success: false, error: 'First and last name are required.' };
    if (!isValidMobileNumber(mobile)) return { success: false, error: MOBILE_NUMBER_ERROR };

    await dbConnect();
    await User.updateOne({ _id: userId }, { $set: { firstName, lastName, mobile } });
    return { success: true, data: undefined };
  });
}

export async function changePassword(currentPassword: string, newPassword: string, confirmPassword: string): Promise<AuthGuarded<AuthResult<void>>> {
  return withAuth(async (userId): Promise<AuthResult<void>> => {
    if (!isValidPassword(newPassword)) {
      return { success: false, error: 'New password must be at least 8 characters.' };
    }
    if (newPassword !== confirmPassword) {
      return { success: false, error: 'New passwords do not match.' };
    }

    await dbConnect();
    const user = await User.findById(userId);
    if (!user) return { success: false, error: 'User not found.' };
    if (!user.password) {
      return { success: false, error: 'This account signs in with an OAuth provider and has no password to change.' };
    }

    const currentMatches = await bcrypt.compare(currentPassword, user.password);
    if (!currentMatches) return { success: false, error: 'Current password is incorrect.' };

    user.password = await bcrypt.hash(newPassword, SALT_ROUNDS);
    await user.save();

    return { success: true, data: undefined };
  });
}

export async function requestPasswordReset(email: string): Promise<AuthResult<{ resetToken: string; expiresAt: string }>> {
  const normalizedEmail = email.trim().toLowerCase();

  await dbConnect();
  const user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    return { success: false, error: 'No account found with this email.' };
  }

  const resetToken = generateResetTokenString();
  const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS).toISOString();
  user.resetToken = resetToken;
  user.resetTokenExpiresAt = expiresAt;
  await user.save();

  return { success: true, data: { resetToken, expiresAt } };
}

/** Shared by validateResetToken() and resetPassword() so the expiry check lives in one place. */
async function findValidResetTokenUser(token: string): Promise<AuthResult<UserDocument>> {
  await dbConnect();
  const user = await User.findOne({ resetToken: token });
  if (!user) {
    return { success: false, error: 'This reset link is invalid. Please request a new one.' };
  }
  if (!user.resetTokenExpiresAt || new Date(user.resetTokenExpiresAt).getTime() < Date.now()) {
    user.resetToken = undefined;
    user.resetTokenExpiresAt = undefined;
    await user.save();
    return { success: false, error: 'This reset link has expired. Please request a new one.' };
  }
  return { success: true, data: user };
}

/** Read-only check used to show/hide the reset form as soon as the page loads. */
export async function validateResetToken(token: string): Promise<AuthResult<{ email: string }>> {
  const result = await findValidResetTokenUser(token);
  if (!result.success) return result;
  return { success: true, data: { email: result.data.email } };
}

export async function resetPassword(
  token: string,
  newPassword: string,
  confirmPassword: string,
): Promise<AuthResult<void>> {
  if (!isValidPassword(newPassword)) {
    return { success: false, error: 'Password must be at least 8 characters.' };
  }
  if (newPassword !== confirmPassword) {
    return { success: false, error: 'Passwords do not match.' };
  }

  const result = await findValidResetTokenUser(token);
  if (!result.success) return result;
  const user = result.data;

  user.password = await bcrypt.hash(newPassword, SALT_ROUNDS);
  user.resetToken = undefined;
  user.resetTokenExpiresAt = undefined;
  await user.save();

  return { success: true, data: undefined };
}
