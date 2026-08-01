'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/components/cart/CartContext';
import CartItemCard from '@/components/cart/CartItemCard';
import CheckoutSummary from '@/components/cart/CheckoutSummary';

export default function CartPageClient() {
  const { items, removeItem, updateQuantity, subtotal, totalQuantity } = useCart();
  const router = useRouter();

  return (
    <main className="mx-auto w-full max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-bold text-slate-900">Your Cart</h1>
          <p className="mt-1.5 text-[15px] text-slate-500">
            {items.length > 0
              ? `${items.length} item${items.length === 1 ? '' : 's'} · ${totalQuantity} units`
              : 'Your cart is currently empty.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-xl border border-slate-200 px-5 py-2.5 text-[14px] font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
        >
          ← Continue Shopping
        </button>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-20 text-center">
          <ShoppingBag className="h-10 w-10 text-slate-300" />
          <p className="mt-4 text-[17px] font-semibold text-slate-700">Your cart is empty</p>
          <p className="mt-1.5 max-w-sm text-[14px] text-slate-500">
            Customize a product and add it to your cart to see it here.
          </p>
          <Link
            href="/"
            className="mt-6 rounded-xl bg-[#2563EB] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-blue-700"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <CartItemCard key={item.cartId} item={item} onRemove={removeItem} onQuantityChange={updateQuantity} />
            ))}
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <CheckoutSummary items={items} subtotal={subtotal} totalQuantity={totalQuantity} />
          </div>
        </div>
      )}
    </main>
  );
}
