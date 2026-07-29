import Link from 'next/link';
import { getNotifications } from '@/actions/admin/notifications';

function formatMoney(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
}

export default async function AdminNotificationsPage() {
  const data = await getNotifications();

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Notifications</h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-xl bg-white shadow">
          <div className="border-b p-6">
            <h2 className="text-lg font-semibold">New Orders</h2>
            <p className="text-xs text-gray-400">Placed in the last 24 hours</p>
          </div>
          {data.newOrders.length === 0 ? (
            <p className="p-6 text-sm text-gray-500">No new orders.</p>
          ) : (
            <ul className="divide-y">
              {data.newOrders.map((order) => (
                <li key={order.orderId} className="p-4">
                  <Link href={`/admin/orders/${order.orderId}`} className="font-medium text-blue-600 hover:underline">
                    {order.orderId}
                  </Link>
                  <p className="text-sm text-gray-600">{order.customerName} · {formatMoney(order.grandTotal)}</p>
                  <p className="text-xs text-gray-400">{formatDateTime(order.orderDate)}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl bg-white shadow">
          <div className="border-b p-6">
            <h2 className="text-lg font-semibold">Out of Stock Products</h2>
            <p className="text-xs text-gray-400">Marked unavailable in Product Management</p>
          </div>
          {data.outOfStockProducts.length === 0 ? (
            <p className="p-6 text-sm text-gray-500">Everything is in stock.</p>
          ) : (
            <ul className="divide-y">
              {data.outOfStockProducts.map((product, i) => (
                <li key={`${product.categorySlug}-${i}`} className="p-4">
                  <p className="font-medium">{product.productName}</p>
                  <Link href="/admin/products" className="text-xs text-blue-600 hover:underline">
                    Manage products
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl bg-white shadow">
          <div className="border-b p-6">
            <h2 className="text-lg font-semibold">Pending Payments</h2>
            <p className="text-xs text-gray-400">Payment not yet collected</p>
          </div>
          {data.pendingPayments.length === 0 ? (
            <p className="p-6 text-sm text-gray-500">No pending payments.</p>
          ) : (
            <ul className="divide-y">
              {data.pendingPayments.map((order) => (
                <li key={order.orderId} className="p-4">
                  <Link href={`/admin/orders/${order.orderId}`} className="font-medium text-blue-600 hover:underline">
                    {order.orderId}
                  </Link>
                  <p className="text-sm text-gray-600">{order.customerName} · {formatMoney(order.grandTotal)}</p>
                  <p className="text-xs uppercase text-gray-400">{order.paymentMethod}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
