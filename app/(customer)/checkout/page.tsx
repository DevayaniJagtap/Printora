'use client';

import { useState } from 'react';
import { AlertCircle, Gift, Tag, X } from 'lucide-react';
import { useCart } from '@/components/cart/CartContext';
import { useCheckout } from '@/hooks/useCheckout';
import OrderSummary from '@/components/checkout/OrderSummary';

function formatMoney(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function titleCase(key: string): string {
  return key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase()).trim();
}

export default function CheckoutPage() {
  const { items } = useCart();
  const { couponCode, couponError, applyCoupon, removeCoupon, giftNote, setGiftNote, totals } = useCheckout();
  const [couponInput, setCouponInput] = useState('');

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-[26px] font-bold text-slate-900">Checkout</h1>
          <p className="mt-1 text-[14px] text-slate-500">Review your order before adding a shipping address.</p>
        </div>

        {/* Products */}
        <div className="flex flex-col gap-3">
          {items.map((item) => {
            const customizationEntries = Object.entries(item.customization ?? {}).filter(([, v]) => v !== '' && v != null);
            return (
              <div key={item.cartId} className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.productName} className="h-20 w-20 flex-none rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">{item.category}</span>
                  <p className="truncate text-[15px] font-semibold text-slate-900">{item.productName}</p>
                  {customizationEntries.length > 0 && (
                    <p className="mt-0.5 truncate text-[12.5px] text-slate-500">
                      {customizationEntries.map(([k, v]) => `${titleCase(k)}: ${v}`).join(' · ')}
                    </p>
                  )}
                  <div className="mt-1.5 flex items-center justify-between">
                    <p className="text-[12.5px] text-slate-500">Qty {item.quantity} · {item.deliveryOption}</p>
                    <p className="text-[14px] font-semibold text-slate-900">{formatMoney(item.price * item.quantity)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Gift note */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <label htmlFor="giftNote" className="flex items-center gap-2 text-[14px] font-semibold text-slate-900">
            <Gift className="h-4 w-4 text-blue-600" />
            Add a gift note (optional)
          </label>
          <textarea
            id="giftNote"
            value={giftNote}
            onChange={(e) => setGiftNote(e.target.value)}
            placeholder="Write a short note to include with this order…"
            maxLength={200}
            rows={3}
            className="mt-3 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
          <p className="mt-1 text-right text-[11px] text-slate-400">{giftNote.length}/200</p>
        </div>

        {/* Coupon */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <label htmlFor="coupon" className="flex items-center gap-2 text-[14px] font-semibold text-slate-900">
            <Tag className="h-4 w-4 text-blue-600" />
            Coupon code
          </label>

          {couponCode ? (
            <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5">
              <p className="text-[13.5px] font-semibold text-emerald-700">
                {couponCode} applied {totals.couponLabel && `— ${totals.couponLabel}`}
              </p>
              <button
                type="button"
                onClick={removeCoupon}
                aria-label="Remove coupon"
                className="rounded p-1 text-emerald-700 transition hover:bg-emerald-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="mt-3 flex gap-2">
              <input
                id="coupon"
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="e.g. PRINT10"
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[14px] uppercase text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="button"
                onClick={() => applyCoupon(couponInput)}
                className="rounded-xl border border-slate-200 px-5 py-2.5 text-[14px] font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
              >
                Apply
              </button>
            </div>
          )}
          {couponError && (
            <p className="mt-2 flex items-center gap-1.5 text-[12.5px] text-red-600">
              <AlertCircle className="h-3.5 w-3.5 flex-none" />
              {couponError}
            </p>
          )}
          <p className="mt-2 text-[11.5px] text-slate-400">Try PRINT10, FLAT200 or FREESHIP.</p>
        </div>
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <OrderSummary hideItems actionLabel="Proceed to Address" actionHref="/checkout/address" />
      </div>
    </div>
  );
}
