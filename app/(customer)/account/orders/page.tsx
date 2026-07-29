import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, Package } from 'lucide-react';
import { getCurrentUser } from '@/actions/user';
import { getOrders } from '@/actions/order';
import { formatEstimatedDelivery } from '@/lib/checkout';
import DownloadInvoiceButton from '@/components/account/DownloadInvoiceButton';

function formatMoney(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function formatOrderDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default async function AccountOrdersPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect('/signin?redirect=/account/orders');

  const ordersResult = await getOrders();
  const orders = ordersResult.ok ? ordersResult.data : [];

  return (
    <main className="mx-auto w-full max-w-[900px] px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/account" className="mb-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600 hover:text-blue-700">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Your Account
      </Link>

      <h1 className="text-[26px] font-bold text-slate-900">Your Orders</h1>
      <p className="mt-1 text-[14px] text-slate-500">{orders.length} order{orders.length === 1 ? '' : 's'} placed</p>

      {orders.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-20 text-center">
          <Package className="h-10 w-10 text-slate-300" />
          <p className="mt-4 text-[17px] font-semibold text-slate-700">No orders yet</p>
          <Link href="/" className="mt-6 rounded-xl bg-[#2563EB] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-blue-700">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-5">
          {orders.map((order) => (
            <div key={order.orderId} className="rounded-2xl border border-slate-200/80 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex flex-wrap gap-x-8 gap-y-2 text-[13px]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Order Placed</p>
                    <p className="mt-0.5 font-semibold text-slate-800">{formatOrderDate(order.orderDate)}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Total</p>
                    <p className="mt-0.5 font-semibold text-slate-800">{formatMoney(order.grandTotal)}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Estimated Delivery</p>
                    <p className="mt-0.5 font-semibold text-slate-800">{formatEstimatedDelivery(order.estimatedDelivery)}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Order #</p>
                    <p className="mt-0.5 font-semibold text-slate-800">{order.orderId}</p>
                  </div>
                </div>
                <DownloadInvoiceButton order={order} />
              </div>

              <div className="mt-4 flex flex-col gap-4">
                {order.items.map((item) => (
                  <div key={item.cartId} className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.productName} className="h-16 w-16 flex-none rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-semibold text-slate-900">{item.productName}</p>
                      <p className="text-[12.5px] text-slate-500">Qty {item.quantity} · {formatMoney(item.price * item.quantity)}</p>
                    </div>
                    <Link
                      href={item.route}
                      className="flex-none rounded-lg border border-slate-200 px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
                    >
                      Buy Again
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
