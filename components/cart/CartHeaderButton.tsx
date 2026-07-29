'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useCart } from './CartContext';

export default function CartHeaderButton() {
  const { totalQuantity } = useCart();

  return (
    <Link
      href="/cart"
      className="relative inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-[13px] text-[15px] font-semibold text-white shadow-sm transition hover:bg-blue-700"
    >
      <ShoppingBag className="h-4.5 w-4.5" />
      <span className="hidden sm:inline">Cart</span>
      {totalQuantity > 0 && (
        <span className="absolute -right-2 -top-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-bold text-white shadow-sm">
          {totalQuantity > 99 ? '99+' : totalQuantity}
        </span>
      )}
    </Link>
  );
}
