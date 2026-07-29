'use client';

import { useCheckoutContext } from '@/contexts/CheckoutContext';

/** Consumer-facing entry point for the checkout wizard — wraps CheckoutContext. */
export function useCheckout() {
  return useCheckoutContext();
}
