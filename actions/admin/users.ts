'use server';

/* ─────────────────────────────────────────────────────────────
   Printora Admin – User Management
   Operates on the existing User collection only. Every export is
   gated by requireAdmin(). Actions that could lock the acting admin
   out of their own account (disabling/deleting/role-changing self)
   are blocked server-side.
   ───────────────────────────────────────────────────────────── */

import { dbConnect } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/admin';
import { User } from '@/models/User';
import { isValidEmail } from '@/lib/auth';
import { isValidMobileNumber, MOBILE_NUMBER_ERROR } from '@/lib/validators';
import { logActivity } from '@/actions/admin/activity';
import type { Result } from '@/types/result';

const PAGE_SIZE_DEFAULT = 20;

export type UserRole = 'user' | 'admin';

/* ── List (search / filter / paginate) ─────────────────────────── */

export interface AdminUserListItem {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: UserRole;
  joinedDate: string;
  disabled: boolean;
}

export interface AdminUserListResult {
  users: AdminUserListItem[];
  total: number;
  page: number;
  pageSize: number;
}

export async function getAdminUsers(params: {
  search?: string;
  role?: UserRole;
  page?: number;
  pageSize?: number;
}): Promise<AdminUserListResult> {
  await requireAdmin();
  await dbConnect();

  const page = Math.max(1, params.page ?? 1);
  const pageSize = params.pageSize ?? PAGE_SIZE_DEFAULT;
  const search = params.search?.trim();

  const matchStage: Record<string, unknown> = {};
  if (params.role) matchStage.role = params.role;
  if (search) {
    matchStage.$or = [
      { fullName: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const pipeline = [
    {
      $addFields: {
        fullName: { $trim: { input: { $concat: ['$firstName', ' ', '$lastName'] } } },
      },
    },
    ...(Object.keys(matchStage).length ? [{ $match: matchStage }] : []),
    { $sort: { createdAt: -1 as const } },
    {
      $facet: {
        data: [
          { $skip: (page - 1) * pageSize },
          { $limit: pageSize },
          {
            $project: {
              _id: 0,
              id: { $toString: '$_id' },
              name: '$fullName',
              email: 1,
              mobile: 1,
              role: 1,
              joinedDate: '$createdAt',
              disabled: { $eq: ['$disabled', true] },
            },
          },
        ],
        totalCount: [{ $count: 'count' }],
      },
    },
  ];

  const [result] = await User.aggregate<{
    data: AdminUserListItem[];
    totalCount: { count: number }[];
  }>(pipeline);

  return {
    users: result?.data ?? [],
    total: result?.totalCount[0]?.count ?? 0,
    page,
    pageSize,
  };
}

/* ── Single user (view / edit) ─────────────────────────────────── */

export interface AdminUserDetail {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  role: UserRole;
  joinedDate: string;
  disabled: boolean;
}

export async function getAdminUser(userId: string): Promise<AdminUserDetail | null> {
  await requireAdmin();
  await dbConnect();

  const user = await User.findById(userId).lean();
  if (!user) return null;

  return {
    id: user._id.toString(),
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    mobile: user.mobile ?? '',
    role: user.role,
    joinedDate: user.createdAt,
    disabled: user.disabled === true,
  };
}

/* ── Mutations ──────────────────────────────────────────────────── */

export interface UserFormInput {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
}

export async function updateUser(userId: string, input: UserFormInput): Promise<Result<void>> {
  await requireAdmin();

  const firstName = input.firstName.trim();
  const lastName = input.lastName.trim();
  const email = input.email.trim().toLowerCase();
  const mobile = input.mobile.trim();

  if (!firstName || !lastName) return { success: false, error: 'First and last name are required.' };
  if (!isValidEmail(email)) return { success: false, error: 'Please enter a valid email address.' };
  if (!isValidMobileNumber(mobile)) return { success: false, error: MOBILE_NUMBER_ERROR };

  await dbConnect();

  const emailTaken = await User.findOne({ email, _id: { $ne: userId } }).select('_id');
  if (emailTaken) return { success: false, error: 'Another account already uses this email address.' };

  const result = await User.updateOne({ _id: userId }, { $set: { firstName, lastName, email, mobile } });
  if (result.matchedCount === 0) return { success: false, error: 'User not found.' };
  return { success: true, data: undefined };
}

export async function toggleUserDisabled(userId: string, disabled: boolean): Promise<Result<void>> {
  const session = await requireAdmin();
  if (session.userId === userId) return { success: false, error: 'You cannot disable your own account.' };

  await dbConnect();
  const result = await User.updateOne({ _id: userId }, { $set: { disabled } });
  if (result.matchedCount === 0) return { success: false, error: 'User not found.' };
  return { success: true, data: undefined };
}

export async function updateUserRole(userId: string, role: UserRole): Promise<Result<void>> {
  const session = await requireAdmin();
  if (session.userId === userId) return { success: false, error: 'You cannot change your own role.' };
  if (role !== 'user' && role !== 'admin') return { success: false, error: 'Invalid role.' };

  await dbConnect();
  const target = await User.findById(userId).select('email role');
  const result = await User.updateOne({ _id: userId }, { $set: { role } });
  if (result.matchedCount === 0) return { success: false, error: 'User not found.' };

  await logActivity(session.userId, 'user_role_changed', target?.email ?? userId, `${target?.role ?? '?'} → ${role}`);
  return { success: true, data: undefined };
}

export async function deleteUser(userId: string): Promise<Result<void>> {
  const session = await requireAdmin();
  if (session.userId === userId) return { success: false, error: 'You cannot delete your own account.' };

  await dbConnect();
  const result = await User.deleteOne({ _id: userId });
  if (result.deletedCount === 0) return { success: false, error: 'User not found.' };
  return { success: true, data: undefined };
}
