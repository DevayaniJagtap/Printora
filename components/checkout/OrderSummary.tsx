'use client';

import Link from 'next/link';
import { Loader2, Tag, Truck } from 'lucide-react';
import { useCart } from '@/components/cart/CartContext';
import { useCheckout } from '@/hooks/useCheckout';
import { formatEstimatedDelivery } from '@/lib/checkout';

function formatMoney(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

interface OrderSummaryProps {
  /** Hide the compact item list — use on pages that already show full item cards. */
  hideItems?: boolean;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  actionDisabled?: boolean;
  isSubmitting?: boolean;
}

export default function OrderSummary({
  hideItems = false,
  actionLabel,
  actionHref,
  onAction,
  actionDisabled = false,
  isSubmitting = false,
}: OrderSummaryProps) {
  const { items, totalQuantity } = useCart();
  const { totals, couponCode, estimatedDeliveryIso } = useCheckout();

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
      <h2 className="text-[17px] font-bold text-slate-900">Order Summary</h2>

      {!hideItems && (
        <div className="mt-4 flex flex-col gap-3 border-b border-slate-100 pb-4">
          {items.map((item) => (
            <div key={item.cartId} className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.productName} className="h-12 w-12 flex-none rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-slate-900">{item.productName}</p>
                <p className="text-[12px] text-slate-500">Qty {item.quantity}</p>
              </div>
              <p className="flex-none text-[13px] font-semibold text-slate-800">
                {formatMoney(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      )}

      <dl className="mt-4 space-y-3 text-[14px]">
        <div className="flex items-center justify-between">
          <dt className="text-slate-500">Subtotal ({totalQuantity} units)</dt>
          <dd className="font-semibold text-slate-900">{formatMoney(totals.subtotal)}</dd>
        </div>
        {totals.discount > 0 && (
          <div className="flex items-center justify-between text-emerald-600">
            <dt className="flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5" /> Coupon {couponCode && `(${couponCode})`}
            </dt>
            <dd className="font-semibold">−{formatMoney(totals.discount)}</dd>
          </div>
        )}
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
          <dt className="flex items-center gap-1.5 text-slate-500">
            <Truck className="h-3.5 w-3.5" /> Estimated Delivery
          </dt>
          <dd className="font-semibold text-slate-900">{formatEstimatedDelivery(estimatedDeliveryIso)}</dd>
        </div>
      </dl>

      <div className="mt-5 border-t border-slate-100 pt-5">
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-bold text-slate-900">Grand Total</p>
          <p className="text-[22px] font-black text-slate-950">{formatMoney(totals.grandTotal)}</p>
        </div>
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          aria-disabled={actionDisabled}
          className={`mt-6 flex w-full items-center justify-center rounded-xl py-3.5 text-[15px] font-semibold text-white transition ${
            actionDisabled ? 'pointer-events-none bg-slate-300' : 'bg-[#2563EB] hover:bg-blue-700'
          }`}
        >
          {actionLabel}
        </Link>
      )}

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          disabled={actionDisabled || isSubmitting}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3.5 text-[15px] font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {actionLabel}
        </button>
      )}
    </div>
  );
}
