'use server';

/* ─────────────────────────────────────────────────────────────
   Printora Admin – Notifications
   Fully derived from existing data on every read — no separate
   notifications collection, no read/unread state.

   Note on "Low Stock Products": the product schema only tracks a
   boolean `inStock` flag (see models/Category.ts), not a numeric
   quantity, so there is no real "low stock" threshold to compute.
   This surfaces products where inStock === false instead — the
   closest honest, real-data equivalent.
   ───────────────────────────────────────────────────────────── */

import { dbConnect } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/admin';
import { Category } from '@/models/Category';
import { Order } from '@/models/Order';

const NEW_ORDER_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours

export interface NewOrderNotification {
  orderId: string;
  customerName: string;
  grandTotal: number;
  orderDate: string;
}

export interface OutOfStockNotification {
  categorySlug: string;
  productName: string;
}

export interface PendingPaymentNotification {
  orderId: string;
  customerName: string;
  grandTotal: number;
  paymentMethod: string;
}

export interface NotificationsData {
  newOrders: NewOrderNotification[];
  outOfStockProducts: OutOfStockNotification[];
  pendingPayments: PendingPaymentNotification[];
}

interface PopulatedOrderCustomer {
  firstName?: string;
  lastName?: string;
}

export async function getNotifications(): Promise<NotificationsData> {
  await requireAdmin();
  await dbConnect();

  const since = new Date(Date.now() - NEW_ORDER_WINDOW_MS).toISOString();

  const [newOrdersRaw, outOfStockRaw, pendingPaymentsRaw] = await Promise.all([
    Order.find({ orderDate: { $gte: since } })
      .sort({ orderDate: -1 })
      .populate('userId', 'firstName lastName')
      .lean(),
    Category.aggregate<{ categorySlug: string; productName: string }>([
      { $unwind: '$products' },
      { $match: { 'products.inStock': false } },
      { $project: { _id: 0, categorySlug: '$slug', productName: '$products.name' } },
    ]),
    Order.find({ paymentStatus: 'pending' })
      .sort({ orderDate: -1 })
      .populate('userId', 'firstName lastName')
      .lean(),
  ]);

  const newOrders: NewOrderNotification[] = newOrdersRaw.map((order) => {
    const customer = order.userId as unknown as PopulatedOrderCustomer | null;
    return {
      orderId: order.orderId,
      customerName: customer ? `${customer.firstName ?? ''} ${customer.lastName ?? ''}`.trim() || 'Unknown' : 'Unknown',
      grandTotal: order.grandTotal,
      orderDate: order.orderDate,
    };
  });

  const pendingPayments: PendingPaymentNotification[] = pendingPaymentsRaw.map((order) => {
    const customer = order.userId as unknown as PopulatedOrderCustomer | null;
    return {
      orderId: order.orderId,
      customerName: customer ? `${customer.firstName ?? ''} ${customer.lastName ?? ''}`.trim() || 'Unknown' : 'Unknown',
      grandTotal: order.grandTotal,
      paymentMethod: order.payment.method,
    };
  });

  return { newOrders, outOfStockProducts: outOfStockRaw, pendingPayments };
}
