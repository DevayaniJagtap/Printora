'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  addToCart,
  clearCart as clearCartAction,
  getCart,
  removeFromCart,
  updateCartItem,
  updateCartQuantity,
} from '@/actions/cart';
import type { CartItem } from '@/lib/cart';

/**
 * Logs the exact payload about to cross the wire to addToCart/updateCartItem,
 * and flags (without altering) anything that shouldn't be there — a raw
 * base64 data: URL, or a File/Blob/FileList/ArrayBuffer that never got
 * uploaded and reduced to {name, previewUrl} first.
 */
function logCartPayload(action: 'addToCart' | 'updateCartItem', item: CartItem): void {
  const suspicious = Object.entries(item.uploadedFiles ?? {}).filter(
    ([, file]) =>
      file instanceof File ||
      file instanceof Blob ||
      file instanceof ArrayBuffer ||
      (typeof file?.previewUrl === 'string' && file.previewUrl.startsWith('data:')),
  );

  console.log(`[Cart] payload immediately before ${action}():`, JSON.parse(JSON.stringify(item)));

  if (suspicious.length > 0) {
    console.warn(
      `[Cart] ${action}() payload still contains a raw File/Blob/base64 value for: ${suspicious.map(([key]) => key).join(', ')} — uploadIfNeeded() should have replaced this with { name, previewUrl } first.`,
    );
  }
}

interface CartContextValue {
  items: CartItem[];
  /** True once the initial client-side load (Server Action call) has completed. */
  isHydrated: boolean;
  /** Returns false (and redirects to /signin) when the visitor isn't authenticated. */
  addItem: (item: CartItem) => Promise<boolean>;
  updateItem: (cartId: string, item: CartItem) => Promise<boolean>;
  updateQuantity: (cartId: string, quantity: number) => Promise<void>;
  removeItem: (cartId: string) => Promise<void>;
  getItem: (cartId: string) => CartItem | undefined;
  clearCart: () => Promise<void>;
  /** Re-fetches from the server — used after actions (like placing an order) that mutate the cart server-side directly. */
  refreshCart: () => Promise<void>;
  totalQuantity: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const router = useRouter();

  // Load from MongoDB (via Server Action) after mount only — keeps server
  // and first client render identical (empty array) so there is no
  // hydration mismatch.
  useEffect(() => {
    getCart()
      .then(setItems)
      .finally(() => setIsHydrated(true));
  }, []);

  function redirectToSignIn() {
    router.push(`/signin?redirect=${encodeURIComponent(window.location.pathname)}`);
  }

  async function addItem(item: CartItem): Promise<boolean> {
    logCartPayload('addToCart', item);
    const result = await addToCart(item);
    if (!result.ok) {
      redirectToSignIn();
      return false;
    }
    setItems(result.data);
    return true;
  }

  async function updateItem(cartId: string, item: CartItem): Promise<boolean> {
    logCartPayload('updateCartItem', item);
    const result = await updateCartItem(cartId, item);
    if (!result.ok) {
      redirectToSignIn();
      return false;
    }
    setItems(result.data);
    return true;
  }

  async function updateQuantity(cartId: string, quantity: number): Promise<void> {
    if (quantity < 1) return;
    const result = await updateCartQuantity(cartId, quantity);
    if (!result.ok) {
      redirectToSignIn();
      return;
    }
    setItems(result.data);
  }

  async function removeItem(cartId: string): Promise<void> {
    const result = await removeFromCart(cartId);
    if (!result.ok) {
      redirectToSignIn();
      return;
    }
    setItems(result.data);
  }

  function getItem(cartId: string) {
    return items.find((it) => it.cartId === cartId);
  }

  async function clearCart(): Promise<void> {
    const result = await clearCartAction();
    if (!result.ok) {
      redirectToSignIn();
      return;
    }
    setItems([]);
  }

  async function refreshCart(): Promise<void> {
    setItems(await getCart());
  }

  const totalQuantity = useMemo(() => items.reduce((sum, it) => sum + it.quantity, 0), [items]);
  const subtotal = useMemo(() => items.reduce((sum, it) => sum + it.price * it.quantity, 0), [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isHydrated,
        addItem,
        updateItem,
        updateQuantity,
        removeItem,
        getItem,
        clearCart,
        refreshCart,
        totalQuantity,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
