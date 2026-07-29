'use client';

import { useEffect, useState } from 'react';
import { useCart } from './CartContext';
import type { CartItem } from '@/lib/cart';

/**
 * Reads ?cartId=... from the URL (client-side, after mount — avoids any
 * useSearchParams/Suspense requirement) and looks it up in the cart.
 * Product customization pages use this to prefill their selections when
 * the user arrives via the cart's "Edit" button.
 */
export function useCartEdit(): { cartId: string | null; editingItem: CartItem | undefined } {
  const { getItem } = useCart();
  const [cartId, setCartId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setCartId(params.get('cartId'));
  }, []);

  return { cartId, editingItem: cartId ? getItem(cartId) : undefined };
}
