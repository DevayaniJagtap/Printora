import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getAdminOrder, updateOrderStatus } from '@/actions/admin/orders';
import OrderStatusControl from '@/components/admin/OrderStatusControl';
import PaymentStatusBadge from '@/components/admin/PaymentStatusBadge';

function formatMoney(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default async function AdminOrderDetailPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  const order = await getAdminOrder(orderId);
  if (!order) notFound();

  return (
    <div>
      <Link href="/admin/orders" className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-blue-700">
        <ArrowLeft className="h-4 w-4" /> Back to Orders
      </Link>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{order.orderId}</h1>
          <p className="mt-1 text-sm text-gray-500">Placed on {formatDate(order.orderDate)}</p>
        </div>
        <OrderStatusControl initialStatus={order.status} updateStatus={updateOrderStatus.bind(null, order.orderId)} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <section className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 text-lg font-semibold">Items</h2>
            <div className="flex flex-col divide-y">
              {order.items.map((item) => (
                <div key={item.cartId} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.productName} className="h-14 w-14 rounded-md border object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{item.productName}</p>
                    <p className="text-sm text-gray-500">
                      Qty {item.quantity} · {formatMoney(item.price)} each
                    </p>
                  </div>
                  <p className="font-medium">{formatMoney(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 text-lg font-semibold">Shipping Address</h2>
            <p className="font-medium">
              {order.address.firstName} {order.address.lastName}
            </p>
            <p className="text-sm text-gray-600">{order.address.addressLine1}</p>
            {order.address.addressLine2 && <p className="text-sm text-gray-600">{order.address.addressLine2}</p>}
            <p className="text-sm text-gray-600">
              {order.address.city}, {order.address.state} {order.address.pincode}
            </p>
            <p className="text-sm text-gray-600">{order.address.country}</p>
            <p className="mt-2 text-sm text-gray-600">{order.address.phone}</p>
          </section>
        </div>

        <div className="flex flex-col gap-6">
          <section className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 text-lg font-semibold">Customer</h2>
            <p className="font-medium">{order.customerName}</p>
            <p className="text-sm text-gray-600">{order.customerEmail}</p>
            {order.customerMobile && <p className="text-sm text-gray-600">{order.customerMobile}</p>}
          </section>

          <section className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 text-lg font-semibold">Payment</h2>
            <div className="mb-3">
              <PaymentStatusBadge status={order.paymentStatus} />
            </div>
            <p className="text-sm text-gray-600 capitalize">Method: {order.payment.method.replace('-', ' ')}</p>
            {order.payment.cardNumberMasked && <p className="text-sm text-gray-600">Card: {order.payment.cardNumberMasked}</p>}
            {order.payment.upiId && <p className="text-sm text-gray-600">UPI: {order.payment.upiId}</p>}
            {order.payment.bankName && <p className="text-sm text-gray-600">Bank: {order.payment.bankName}</p>}
          </section>

          <section className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span>{formatMoney(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span>{formatMoney(order.shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tax</span>
                <span>{formatMoney(order.tax)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount{order.couponLabel ? ` (${order.couponLabel})` : ''}</span>
                  <span>-{formatMoney(order.discount)}</span>
                </div>
              )}
              <div className="mt-2 flex justify-between border-t pt-2 font-semibold">
                <span>Grand Total</span>
                <span>{formatMoney(order.grandTotal)}</span>
              </div>
            </div>
            {order.giftNote && (
              <div className="mt-4 rounded-md bg-gray-50 p-3 text-sm text-gray-600">
                <p className="mb-1 font-medium text-gray-700">Gift Note</p>
                {order.giftNote}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
