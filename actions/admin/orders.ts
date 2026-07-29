'use server';

/* ─────────────────────────────────────────────────────────────
   Printora Admin – Order Management
   Reads/writes the existing Order collection (models/Order.ts) only —
   no new collections, no duplicate order data. Every export is gated
   by requireAdmin().
   ───────────────────────────────────────────────────────────── */

import { dbConnect } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/admin';
import { Order, ORDER_STATUSES, type OrderStatus, type OrderPaymentStatus } from '@/models/Order';
import { logActivity } from '@/actions/admin/activity';
import type { CartItem } from '@/lib/cart';
import type { Address } from '@/types/address';
import type { PaymentInfo } from '@/types/payment';
import type { Result } from '@/types/result';

const PAGE_SIZE_DEFAULT = 20;

function toPlain<T>(doc: unknown): T {
  const plain = JSON.parse(JSON.stringify(doc));
  if (plain && typeof plain === 'object') {
    delete (plain as Record<string, unknown>)._id;
    delete (plain as Record<string, unknown>).__v;
  }
  return plain as T;
}

/* ── List (search / filter / paginate) ─────────────────────────── */

export interface AdminOrderListItem {
  orderId: string;
  customerName: string;
  customerEmail: string;
  grandTotal: number;
  paymentStatus: OrderPaymentStatus;
  status: OrderStatus;
  orderDate: string;
}

export interface AdminOrderListResult {
  orders: AdminOrderListItem[];
  total: number;
  page: number;
  pageSize: number;
}

export async function getAdminOrders(params: {
  search?: string;
  status?: OrderStatus;
  paymentStatus?: OrderPaymentStatus;
  /** Calendar day, "YYYY-MM-DD" — matches the date portion of the stored ISO orderDate. */
  date?: string;
  page?: number;
  pageSize?: number;
}): Promise<AdminOrderListResult> {
  await requireAdmin();
  await dbConnect();

  const page = Math.max(1, params.page ?? 1);
  const pageSize = params.pageSize ?? PAGE_SIZE_DEFAULT;
  const search = params.search?.trim();

  const matchStage: Record<string, unknown> = {};
  if (params.status) matchStage.status = params.status;
  if (params.paymentStatus) matchStage.paymentStatus = params.paymentStatus;
  if (params.date) matchStage.orderDate = { $regex: `^${params.date}` };
  if (search) {
    matchStage.$or = [
      { orderId: { $regex: search, $options: 'i' } },
      { customerName: { $regex: search, $options: 'i' } },
    ];
  }

  const pipeline = [
    { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
    { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
    {
      $addFields: {
        customerName: {
          $trim: {
            input: { $concat: [{ $ifNull: ['$user.firstName', ''] }, ' ', { $ifNull: ['$user.lastName', ''] }] },
          },
        },
        customerEmail: { $ifNull: ['$user.email', ''] },
      },
    },
    ...(Object.keys(matchStage).length ? [{ $match: matchStage }] : []),
    { $sort: { orderDate: -1 as const } },
    {
      $facet: {
        data: [
          { $skip: (page - 1) * pageSize },
          { $limit: pageSize },
          {
            $project: {
              _id: 0,
              orderId: 1,
              customerName: 1,
              customerEmail: 1,
              grandTotal: 1,
              paymentStatus: 1,
              status: 1,
              orderDate: 1,
            },
          },
        ],
        totalCount: [{ $count: 'count' }],
      },
    },
  ];

  const [result] = await Order.aggregate<{
    data: AdminOrderListItem[];
    totalCount: { count: number }[];
  }>(pipeline);

  return {
    orders: result?.data ?? [],
    total: result?.totalCount[0]?.count ?? 0,
    page,
    pageSize,
  };
}

/* ── Single order (detail view) ────────────────────────────────── */

export interface AdminOrderDetail {
  orderId: string;
  orderDate: string;
  estimatedDelivery: string;
  status: OrderStatus;
  paymentStatus: OrderPaymentStatus;
  customerName: string;
  customerEmail: string;
  customerMobile: string;
  items: CartItem[];
  address: Address;
  payment: PaymentInfo;
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  couponCode?: string;
  couponLabel?: string;
  giftNote?: string;
  grandTotal: number;
}

interface PopulatedOrderUser {
  firstName?: string;
  lastName?: string;
  email?: string;
  mobile?: string;
}

export async function getAdminOrder(orderId: string): Promise<AdminOrderDetail | null> {
  await requireAdmin();
  await dbConnect();

  const doc = await Order.findOne({ orderId })
    .populate<{ userId: PopulatedOrderUser | null }>('userId', 'firstName lastName email mobile')
    .lean();
  if (!doc) return null;

  const plain = toPlain<Omit<typeof doc, 'userId'> & { userId: PopulatedOrderUser | null }>(doc);
  const user = plain.userId;

  return {
    orderId: plain.orderId,
    orderDate: plain.orderDate,
    estimatedDelivery: plain.estimatedDelivery,
    status: plain.status,
    paymentStatus: plain.paymentStatus,
    customerName: user ? `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() || 'Unknown' : 'Unknown',
    customerEmail: user?.email ?? '',
    customerMobile: user?.mobile ?? '',
    items: plain.items,
    address: plain.address,
    payment: plain.payment,
    subtotal: plain.subtotal,
    shipping: plain.shipping,
    tax: plain.tax,
    discount: plain.discount,
    couponCode: plain.couponCode,
    couponLabel: plain.couponLabel,
    giftNote: plain.giftNote,
    grandTotal: plain.grandTotal,
  };
}

/* ── Mutations ──────────────────────────────────────────────────── */

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<Result<void>> {
  const session = await requireAdmin();

  if (!ORDER_STATUSES.includes(status)) return { success: false, error: 'Invalid order status.' };

  await dbConnect();
  const existing = await Order.findOne({ orderId }).select('status');
  const result = await Order.updateOne({ orderId }, { $set: { status } });
  if (result.matchedCount === 0) return { success: false, error: 'Order not found.' };

  await logActivity(session.userId, 'order_status_updated', orderId, `${existing?.status ?? '?'} → ${status}`);
  return { success: true, data: undefined };
}
