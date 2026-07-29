'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Download, PackageCheck } from 'lucide-react';
import { getOrderById } from '@/actions/order';
import { formatEstimatedDelivery } from '@/lib/checkout';
import { downloadInvoice } from '@/lib/invoice';
import type { Order } from '@/types/order';

function formatMoney(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function formatOrderDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    const orderId = new URLSearchParams(window.location.search).get('orderId');
    if (!orderId) {
      setOrder(null);
      return;
    }
    getOrderById(orderId).then((result) => {
      setOrder(result.ok ? (result.data ?? null) : null);
    });
  }, []);

  if (order === undefined) return null;

  if (order === null) {
    return (
      <main className="mx-auto flex w-full max-w-[600px] flex-col items-center px-4 py-24 text-center sm:px-6">
        <p className="text-[17px] font-semibold text-slate-700">We couldn&apos;t find that order.</p>
        <Link href="/" className="mt-6 rounded-xl bg-[#2563EB] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-blue-700">
          Back to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-[720px] px-4 py-16 sm:px-6">
      <div className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/50">
          <CheckCircle2 className="h-9 w-9 text-emerald-500" />
        </div>
        <h1 className="mt-6 text-[28px] font-bold text-slate-900">Thank you! Order placed.</h1>
        <p className="mt-2 text-[15px] text-slate-500">
          A confirmation would normally be emailed to you. Your order is saved to your Printora account.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Order Number</p>
            <p className="mt-1 text-[15px] font-bold text-slate-900">{order.orderId}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Order Date</p>
            <p className="mt-1 text-[15px] font-bold text-slate-900">{formatOrderDate(order.orderDate)}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Estimated Delivery</p>
            <p className="mt-1 flex items-center gap-1.5 text-[15px] font-bold text-slate-900">
              <PackageCheck className="h-4 w-4 text-blue-600" />
              {formatEstimatedDelivery(order.estimatedDelivery)}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-5">
          <div className="flex flex-col gap-3">
            {order.items.map((item) => (
              <div key={item.cartId} className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.productName} className="h-12 w-12 flex-none rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-semibold text-slate-900">{item.productName}</p>
                  <p className="text-[12px] text-slate-500">Qty {item.quantity}</p>
                </div>
                <p className="flex-none text-[13.5px] font-semibold text-slate-800">{formatMoney(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
          <p className="text-[15px] font-bold text-slate-900">Grand Total</p>
          <p className="text-[22px] font-black text-slate-950">{formatMoney(order.grandTotal)}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="flex flex-1 items-center justify-center rounded-xl bg-[#2563EB] py-3.5 text-[15px] font-semibold text-white transition hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
        <button
          type="button"
          onClick={() => downloadInvoice(order)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 py-3.5 text-[15px] font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
        >
          <Download className="h-4 w-4" />
          Download Invoice
        </button>
      </div>
    </main>
  );
}
