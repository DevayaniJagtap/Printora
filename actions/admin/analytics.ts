'use server';

/* ─────────────────────────────────────────────────────────────
   Printora Admin – Analytics
   Read-only aggregations over the existing Order/Category
   collections. No new models.
   ───────────────────────────────────────────────────────────── */

import { dbConnect } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/admin';
import { Category } from '@/models/Category';
import { Order, ORDER_STATUSES, type OrderStatus } from '@/models/Order';

export interface OrdersByStatus {
  status: OrderStatus;
  count: number;
}

export interface RevenueSummary {
  totalRevenue: number;
  thisMonthRevenue: number;
  averageOrderValue: number;
  paidRevenue: number;
  pendingRevenue: number;
}

export interface ProductCountByCategory {
  categorySlug: string;
  categoryLabel: string;
  count: number;
}

export interface AnalyticsData {
  ordersByStatus: OrdersByStatus[];
  revenue: RevenueSummary;
  productsByCategory: ProductCountByCategory[];
}

export async function getAnalytics(): Promise<AnalyticsData> {
  await requireAdmin();
  await dbConnect();

  const now = new Date();
  const monthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  const [statusCountsRaw, revenueRaw, thisMonthRaw, paymentRevenueRaw, categoryCountsRaw] = await Promise.all([
    Order.aggregate<{ _id: OrderStatus; count: number }>([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Order.aggregate<{ revenue: number; orders: number }>([
      { $match: { status: { $ne: 'cancelled' } } },
      { $group: { _id: null, revenue: { $sum: '$grandTotal' }, orders: { $sum: 1 } } },
    ]),
    Order.aggregate<{ revenue: number }>([
      { $match: { status: { $ne: 'cancelled' }, orderDate: { $regex: `^${monthPrefix}` } } },
      { $group: { _id: null, revenue: { $sum: '$grandTotal' } } },
    ]),
    Order.aggregate<{ _id: string; revenue: number }>([
      { $match: { status: { $ne: 'cancelled' } } },
      { $group: { _id: '$paymentStatus', revenue: { $sum: '$grandTotal' } } },
    ]),
    Category.aggregate<{ categorySlug: string; categoryLabel: string; count: number }>([
      { $addFields: { categoryLabel: { $arrayElemAt: ['$breadcrumb.label', -1] } } },
      {
        $project: {
          categorySlug: '$slug',
          categoryLabel: { $ifNull: ['$categoryLabel', '$slug'] },
          count: { $size: { $ifNull: ['$products', []] } },
        },
      },
      { $sort: { count: -1 } },
    ]),
  ]);

  const statusMap = new Map(statusCountsRaw.map((s) => [s._id, s.count]));
  const ordersByStatus: OrdersByStatus[] = ORDER_STATUSES.map((status) => ({
    status,
    count: statusMap.get(status) ?? 0,
  }));

  const totalRevenue = revenueRaw[0]?.revenue ?? 0;
  const totalNonCancelledOrders = revenueRaw[0]?.orders ?? 0;
  const paymentRevenueMap = new Map(paymentRevenueRaw.map((p) => [p._id, p.revenue]));

  const revenue: RevenueSummary = {
    totalRevenue,
    thisMonthRevenue: thisMonthRaw[0]?.revenue ?? 0,
    averageOrderValue: totalNonCancelledOrders > 0 ? totalRevenue / totalNonCancelledOrders : 0,
    paidRevenue: paymentRevenueMap.get('paid') ?? 0,
    pendingRevenue: paymentRevenueMap.get('pending') ?? 0,
  };

  const productsByCategory: ProductCountByCategory[] = categoryCountsRaw.map((c) => ({
    categorySlug: c.categorySlug,
    categoryLabel: c.categoryLabel,
    count: c.count,
  }));

  return { ordersByStatus, revenue, productsByCategory };
}
