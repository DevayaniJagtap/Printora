'use client';

import Link from 'next/link';
import { Truck } from 'lucide-react';
import type { CartItem } from '@/lib/cart';
import { calculateTotals } from '@/lib/checkout';

function formatMoney(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export default function CheckoutSummary({
  items,
  subtotal,
  totalQuantity,
  hideAction = false,
}: {
  items: CartItem[];
  subtotal: number;
  totalQuantity: number;
  hideAction?: boolean;
}) {
  const hasExpress = items.some((it) => /express/i.test(it.deliveryOption));
  const estimatedDelivery = items.length === 0
    ? '—'
    : hasExpress
      ? '1–3 business days'
      : '3–7 business days';

  const totals = calculateTotals(subtotal);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
      <h2 className="text-[17px] font-bold text-slate-900">Order Summary</h2>

      <dl className="mt-5 space-y-3 text-[14px]">
        <div className="flex items-center justify-between">
          <dt className="text-slate-500">Subtotal</dt>
          <dd className="font-semibold text-slate-900">{formatMoney(totals.subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-slate-500">Shipping</dt>
          <dd className="font-semibold text-slate-900">
            {totals.shipping === 0 ? 'Free' : formatMoney(totals.shipping)}
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-slate-500">Estimated Tax</dt>
          <dd className="font-semibold text-slate-900">{formatMoney(totals.tax)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-slate-500">Total Quantity</dt>
          <dd className="font-semibold text-slate-900">{totalQuantity} units</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="flex items-center gap-1.5 text-slate-500">
            <Truck className="h-3.5 w-3.5" /> Estimated Delivery
          </dt>
          <dd className="font-semibold text-slate-900">{estimatedDelivery}</dd>
        </div>
      </dl>

      <div className="mt-5 border-t border-slate-100 pt-5">
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-bold text-slate-900">Grand Total</p>
          <p className="text-[22px] font-black text-slate-950">{formatMoney(totals.grandTotal)}</p>
        </div>
        {totals.shipping > 0 && (
          <p className="mt-1 text-[12px] text-slate-400">
            Free shipping on orders over ₹1,999.
          </p>
        )}
      </div>

      {!hideAction && (
        <Link
          href="/checkout"
          aria-disabled={items.length === 0}
          className={`mt-6 flex w-full items-center justify-center rounded-xl py-3.5 text-[15px] font-semibold text-white transition ${
            items.length === 0
              ? 'pointer-events-none bg-slate-300'
              : 'bg-[#2563EB] hover:bg-blue-700'
          }`}
        >
          Continue to Checkout
        </Link>
      )}
    </div>
  );
}
