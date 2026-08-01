'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CheckoutProvider, useCheckoutContext } from '@/contexts/CheckoutContext';
import { useCart } from '@/components/cart/CartContext';
import CheckoutStepper from '@/components/checkout/CheckoutStepper';

function CheckoutGuard({ children }: { children: React.ReactNode }) {
  const { items, isHydrated } = useCart();
  const { orderJustPlaced } = useCheckoutContext();
  const router = useRouter();

  useEffect(() => {
    // Wait for the initial getCart() Server Action to resolve — items is
    // always [] for one tick before that, and redirecting on that tick
    // would bounce users with a non-empty cart straight back to /cart.
    // Also skip it right after a successful order placement: placeOrder()
    // clears the cart as part of its own flow, and without this check that
    // empty-cart state races the Review page's redirect to /order-success,
    // sometimes winning and stranding the user on a blank /checkout/review.
    if (isHydrated && items.length === 0 && !orderJustPlaced) {
      router.replace('/cart');
    }
  }, [isHydrated, items.length, orderJustPlaced, router]);

  if (!isHydrated) return null;
  if (items.length === 0 && !orderJustPlaced) return null;
  return <>{children}</>;
}

export default function CheckoutClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <CheckoutProvider>
      <CheckoutGuard>
        <main className="mx-auto w-full max-w-[1300px] px-4 py-8 sm:px-6 lg:px-8">
          <CheckoutStepper />
          {children}
        </main>
      </CheckoutGuard>
    </CheckoutProvider>
  );
}
