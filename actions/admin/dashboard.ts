'use server';

/* ─────────────────────────────────────────────────────────────
   Printora Admin – Dashboard stats
   Reads only existing models. Product counts come from
   Category.products[] (the embedded array the live website
   actually renders — see actions/catalog.ts), not the standalone
   Product collection, per the agreed source of truth.

   "Active" counts any product whose `active` field is not exactly
   `false`, matching the enable/disable toggle in Product Management.
   ───────────────────────────────────────────────────────────── */

import { dbConnect } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/admin';
import { Category } from '@/models/Category';
import { Order } from '@/models/Order';
import { User } from '@/models/User';
import { Payment } from '@/models/Payment';

export interface RecentOrderSummary {
  orderId: string;
  customerName: string;
  customerEmail: string;
  orderDate: string;
  status: string;
  grandTotal: number;
}

export interface RecentUserSummary {
  id: string;
  name: string;
  email: string;
  joinedDate: string;
}

export interface TopProductSummary {
  productId: string;
  productName: string;
  quantitySold: number;
}

export interface MonthlySales {
  month: string;
  revenue: number;
  orders: number;
}

export interface DashboardStats {
  totalProducts: number;
  activeProducts: number;
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  cancelledOrders: number;
  totalUsers: number;
  totalAdmins: number;
  totalPayments: number;
  /** Sum of grandTotal across every non-cancelled order. */
  totalRevenue: number;
  recentOrders: RecentOrderSummary[];
  recentUsers: RecentUserSummary[];
  topProducts: TopProductSummary[];
  /** Last 6 calendar months, oldest first. */
  monthlySales: MonthlySales[];
}

interface PopulatedOrderCustomer {
  firstName?: string;
  lastName?: string;
  email?: string;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  await requireAdmin();
  await dbConnect();

  const [
    productStats,
    totalOrders,
    pendingOrders,
    deliveredOrders,
    cancelledOrders,
    totalUsers,
    totalAdmins,
    totalPayments,
    revenueStats,
    recentOrdersRaw,
    recentUsersRaw,
    topProductsRaw,
    monthlySalesRaw,
  ] = await Promise.all([
    Category.aggregate([
      { $unwind: '$products' },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          active: { $sum: { $cond: [{ $ne: ['$products.active', false] }, 1, 0] } },
        },
      },
    ]),
    Order.countDocuments(),
    // "Pending" = not yet delivered and not cancelled — still moving through fulfillment.
    Order.countDocuments({ status: { $nin: ['delivered', 'cancelled'] } }),
    Order.countDocuments({ status: 'delivered' }),
    Order.countDocuments({ status: 'cancelled' }),
    User.countDocuments(),
    User.countDocuments({ role: 'admin' }),
    Payment.countDocuments(),
    Order.aggregate<{ revenue: number }>([
      { $match: { status: { $ne: 'cancelled' } } },
      { $group: { _id: null, revenue: { $sum: '$grandTotal' } } },
    ]),
    Order.find({})
      .sort({ orderDate: -1 })
      .limit(5)
      .populate('userId', 'firstName lastName email')
      .lean(),
    User.find({}).sort({ createdAt: -1 }).limit(5).select('firstName lastName email createdAt').lean(),
    Order.aggregate<{ _id: string; productName: string; quantitySold: number }>([
      { $match: { status: { $ne: 'cancelled' } } },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.productId',
          productName: { $first: '$items.productName' },
          quantitySold: { $sum: '$items.quantity' },
        },
      },
      { $sort: { quantitySold: -1 } },
      { $limit: 5 },
    ]),
    Order.aggregate<{ _id: string; revenue: number; orders: number }>([
      { $match: { status: { $ne: 'cancelled' } } },
      {
        $group: {
          _id: { $substrCP: ['$orderDate', 0, 7] },
          revenue: { $sum: '$grandTotal' },
          orders: { $sum: 1 },
        },
      },
    ]),
  ]);

  const { total: totalProducts = 0, active: activeProducts = 0 } = productStats[0] ?? {};
  const totalRevenue = revenueStats[0]?.revenue ?? 0;

  const recentOrders: RecentOrderSummary[] = recentOrdersRaw.map((order) => {
    const customer = order.userId as unknown as PopulatedOrderCustomer | null;
    const name = customer ? `${customer.firstName ?? ''} ${customer.lastName ?? ''}`.trim() : '';
    return {
      orderId: order.orderId,
      customerName: name || 'Unknown customer',
      customerEmail: customer?.email ?? '—',
      orderDate: order.orderDate,
      status: order.status,
      grandTotal: order.grandTotal,
    };
  });

  const recentUsers: RecentUserSummary[] = recentUsersRaw.map((user) => ({
    id: user._id.toString(),
    name: `${user.firstName} ${user.lastName}`.trim(),
    email: user.email,
    joinedDate: user.createdAt,
  }));

  const topProducts: TopProductSummary[] = topProductsRaw.map((p) => ({
    productId: p._id,
    productName: p.productName,
    quantitySold: p.quantitySold,
  }));

  // Always show the last 6 calendar months, even ones with zero orders.
  const monthlyByKey = new Map(monthlySalesRaw.map((m) => [m._id, m]));
  const monthlySales: MonthlySales[] = [];
  const now = new Date();
  for (let i = 5; i >= 0; i -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const match = monthlyByKey.get(key);
    monthlySales.push({
      month: d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
      revenue: match?.revenue ?? 0,
      orders: match?.orders ?? 0,
    });
  }

  return {
    totalProducts,
    activeProducts,
    totalOrders,
    pendingOrders,
    deliveredOrders,
    cancelledOrders,
    totalUsers,
    totalAdmins,
    totalPayments,
    totalRevenue,
    recentOrders,
    recentUsers,
    topProducts,
    monthlySales,
  };
}
