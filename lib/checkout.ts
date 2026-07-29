/* ─────────────────────────────────────────────────────────────
   Printora – Checkout utility
   calculateTotals() is the single source of pricing truth — the
   cart page, checkout page, review page and the final order all
   call this same function so the numbers never drift.
   ───────────────────────────────────────────────────────────── */

import type { OrderTotals } from '@/types/checkout';

const TAX_RATE = 0.05;
const FLAT_SHIPPING = 99;
const FREE_SHIPPING_THRESHOLD = 1999;

interface Coupon {
  type: 'percent' | 'flat' | 'freeship';
  value: number;
  label: string;
}

const COUPONS: Record<string, Coupon> = {
  PRINT10: { type: 'percent', value: 10, label: '10% off your order' },
  FLAT200: { type: 'flat', value: 200, label: '₹200 off your order' },
  FREESHIP: { type: 'freeship', value: 0, label: 'Free shipping' },
};

export function getCoupon(code: string): Coupon | undefined {
  return COUPONS[code.trim().toUpperCase()];
}

export function calculateTotals(subtotal: number, couponCode?: string): OrderTotals {
  const coupon = couponCode ? getCoupon(couponCode) : undefined;

  let discount = 0;
  if (coupon?.type === 'percent') discount = Math.round(subtotal * (coupon.value / 100));
  if (coupon?.type === 'flat') discount = Math.min(coupon.value, subtotal);

  let shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  if (coupon?.type === 'freeship') shipping = 0;

  const tax = Math.round(Math.max(subtotal - discount, 0) * TAX_RATE);
  const grandTotal = Math.max(subtotal - discount, 0) + shipping + tax;

  return { subtotal, shipping, tax, discount, couponLabel: coupon?.label, grandTotal };
}

export function estimateDeliveryDate(fromDate: Date = new Date(), addDays = 5): string {
  const d = new Date(fromDate);
  d.setDate(d.getDate() + addDays);
  return d.toISOString();
}

export function formatEstimatedDelivery(iso: string): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}
