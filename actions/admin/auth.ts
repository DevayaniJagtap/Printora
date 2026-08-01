'use server';

import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { dbConnect } from '@/lib/mongodb';
import { User, type UserDocument } from '@/models/User';
import { createSession, deleteSession } from '@/lib/session';
import { isValidEmail, isValidPassword } from '@/lib/auth';
import type { AuthResult } from '@/types/auth';

const RESET_TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutes
const SALT_ROUNDS = 10;

function generateResetTokenString(): string {
  return Array.from({ length: 12 }, () =>
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(Math.random() * 36)],
  ).join('');
}

export interface AdminSignInInput {
  email: string;
  password: string;
}

export interface AdminSignUpInput {
  fullName: string;
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
}

export interface CurrentAdmin {
  userId: string;
  name: string;
  email: string;
  username?: string;
}

/** Only ever true once — this project allows exactly one administrator account. */
export async function adminExists(): Promise<boolean> {
  await dbConnect();
  const count = await User.countDocuments({ role: 'admin' });
  return count > 0;
}

export async function adminSignUp(input: AdminSignUpInput): Promise<AuthResult<{ userId: string }>> {
  const fullName = input.fullName.trim();
  const email = input.email.trim().toLowerCase();
  const username = input.username.trim();

  if (!fullName) return { success: false, error: 'Full name is required.' };
  if (!isValidEmail(email)) return { success: false, error: 'Please enter a valid email address.' };
  if (!username) return { success: false, error: 'Username is required.' };
  if (!isValidPassword(input.password)) return { success: false, error: 'Password must be at least 8 characters.' };
  if (input.password !== input.confirmPassword) return { success: false, error: 'Passwords do not match.' };

  await dbConnect();

  const existingAdmin = await User.findOne({ role: 'admin' });
  if (existingAdmin) {
    return { success: false, error: 'Administrator account already exists. Please log in.' };
  }

  const existingEmail = await User.findOne({ email });
  if (existingEmail) {
    return { success: false, error: 'An account with this email already exists.' };
  }

  const [firstName, ...rest] = fullName.split(' ');
  const lastName = rest.join(' ') || firstName;

  const hashedPassword = await bcrypt.hash(input.password, SALT_ROUNDS);
  const admin = await User.create({
    firstName,
    lastName,
    email,
    mobile: '',
    username,
    password: hashedPassword,
    role: 'admin',
    createdAt: new Date().toISOString(),
  });

  return { success: true, data: { userId: admin._id.toString() } };
}

export async function adminSignIn(input: AdminSignInInput): Promise<AuthResult<CurrentAdmin>> {
  const email = input.email.trim().toLowerCase();

  await dbConnect();
  const admin = await User.findOne({ email, role: 'admin' });
  if (!admin || !admin.password) {
    return { success: false, error: 'Invalid email or password.' };
  }

  const passwordMatches = await bcrypt.compare(input.password, admin.password);
  if (!passwordMatches) {
    return { success: false, error: 'Invalid email or password.' };
  }

  if (admin.disabled) {
    return { success: false, error: 'This administrator account has been disabled.' };
  }

  const userId = admin._id.toString();
  await createSession(userId, 'admin');

  return {
    success: true,
    data: { userId, name: `${admin.firstName} ${admin.lastName}`.trim(), email: admin.email, username: admin.username },
  };
}

export async function adminSignOut(): Promise<void> {
  await deleteSession();
  redirect('/admin/login');
}

export async function adminRequestPasswordReset(email: string): Promise<AuthResult<{ resetToken: string; expiresAt: string }>> {
  const normalizedEmail = email.trim().toLowerCase();

  await dbConnect();
  const admin = await User.findOne({ email: normalizedEmail, role: 'admin' });
  if (!admin) {
    return { success: false, error: 'No administrator account found with this email.' };
  }

  const resetToken = generateResetTokenString();
  const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS).toISOString();
  admin.resetToken = resetToken;
  admin.resetTokenExpiresAt = expiresAt;
  await admin.save();

  return { success: true, data: { resetToken, expiresAt } };
}

async function findValidAdminResetTokenUser(token: string): Promise<AuthResult<UserDocument>> {
  await dbConnect();
  const admin = await User.findOne({ resetToken: token, role: 'admin' });
  if (!admin) {
    return { success: false, error: 'This reset link is invalid. Please request a new one.' };
  }
  if (!admin.resetTokenExpiresAt || new Date(admin.resetTokenExpiresAt).getTime() < Date.now()) {
    admin.resetToken = undefined;
    admin.resetTokenExpiresAt = undefined;
    await admin.save();
    return { success: false, error: 'This reset link has expired. Please request a new one.' };
  }
  return { success: true, data: admin };
}

export async function adminValidateResetToken(token: string): Promise<AuthResult<{ email: string }>> {
  const result = await findValidAdminResetTokenUser(token);
  if (!result.success) return result;
  return { success: true, data: { email: result.data.email } };
}

export async function adminResetPassword(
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

  const result = await findValidAdminResetTokenUser(token);
  if (!result.success) return result;
  const admin = result.data;

  admin.password = await bcrypt.hash(newPassword, SALT_ROUNDS);
  admin.resetToken = undefined;
  admin.resetTokenExpiresAt = undefined;
  await admin.save();

  return { success: true, data: undefined };
}
