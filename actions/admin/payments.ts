'use server';

/* ─────────────────────────────────────────────────────────────
   Printora Admin – Payments
   Read-only view over the existing Payment collection (models/Payment.ts),
   which stores each user's saved checkout payment method — not a
   transaction ledger (that's Order.grandTotal / paymentStatus, already
   covered by Analytics). No mutations here: editing a customer's stored
   card/UPI details isn't an admin operation this project exposes.
   ───────────────────────────────────────────────────────────── */

import { dbConnect } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/admin';
import { Payment } from '@/models/Payment';
import type { PaymentMethodType } from '@/types/payment';

const PAGE_SIZE_DEFAULT = 20;

export interface AdminPaymentListItem {
  id: string;
  customerName: string;
  customerEmail: string;
  method: PaymentMethodType;
  detail: string;
  updatedAt: string;
}

export interface AdminPaymentListResult {
  payments: AdminPaymentListItem[];
  total: number;
  page: number;
  pageSize: number;
}

export async function getAdminPayments(params: {
  search?: string;
  page?: number;
  pageSize?: number;
}): Promise<AdminPaymentListResult> {
  await requireAdmin();
  await dbConnect();

  const page = Math.max(1, params.page ?? 1);
  const pageSize = params.pageSize ?? PAGE_SIZE_DEFAULT;
  const search = params.search?.trim();

  const matchStage: Record<string, unknown> = {};
  if (search) {
    matchStage.$or = [
      { customerName: { $regex: search, $options: 'i' } },
      { customerEmail: { $regex: search, $options: 'i' } },
    ];
  }

  const pipeline = [
    { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
    { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
    {
      $addFields: {
        customerName: {
          $trim: { input: { $concat: [{ $ifNull: ['$user.firstName', ''] }, ' ', { $ifNull: ['$user.lastName', ''] }] } },
        },
        customerEmail: { $ifNull: ['$user.email', ''] },
        detail: {
          $switch: {
            branches: [
              { case: { $in: ['$method', ['credit-card', 'debit-card']] }, then: { $ifNull: ['$cardNumberMasked', ''] } },
              { case: { $eq: ['$method', 'upi'] }, then: { $ifNull: ['$upiId', ''] } },
              { case: { $eq: ['$method', 'net-banking'] }, then: { $ifNull: ['$bankName', ''] } },
            ],
            default: '',
          },
        },
      },
    },
    ...(Object.keys(matchStage).length ? [{ $match: matchStage }] : []),
    { $sort: { updatedAt: -1 as const } },
    {
      $facet: {
        data: [
          { $skip: (page - 1) * pageSize },
          { $limit: pageSize },
          { $project: { _id: 0, id: { $toString: '$_id' }, customerName: 1, customerEmail: 1, method: 1, detail: 1, updatedAt: 1 } },
        ],
        totalCount: [{ $count: 'count' }],
      },
    },
  ];

  const [result] = await Payment.aggregate<{
    data: AdminPaymentListItem[];
    totalCount: { count: number }[];
  }>(pipeline);

  return {
    payments: result?.data ?? [],
    total: result?.totalCount[0]?.count ?? 0,
    page,
    pageSize,
  };
}
