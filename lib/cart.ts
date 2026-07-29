/* ─────────────────────────────────────────────────────────────
   Printora – Cart JSON utility
   Pure, framework-agnostic helpers shared by the client (building
   a CartItem via buildCartItem()) and actions/cart.ts (server-side
   dedupe/merge logic against the MongoDB-backed cart).
   ───────────────────────────────────────────────────────────── */

export type UploadedFile = { name: string; previewUrl: string };

export interface CartItem {
  cartId: string;
  productId: string;
  slug: string;
  category: string;
  productName: string;
  /** Unit price at the time of add (reflects the selected customization). */
  price: number;
  quantity: number;
  image: string;
  /** Existing browser route to view/edit this exact product's customization. */
  route: string;
  /** Fully dynamic — different products carry different keys (color, size, material, ...). */
  customization: Record<string, string | number | boolean>;
  /** Fully dynamic — e.g. { logo: {...}, design: {...} }. */
  uploadedFiles: Record<string, UploadedFile>;
  deliveryOption: string;
  createdAt: string;
}

function sortKeys<T extends Record<string, unknown>>(obj: T): T {
  return Object.keys(obj)
    .sort()
    .reduce((acc, key) => {
      (acc as Record<string, unknown>)[key] = obj[key];
      return acc;
    }, {} as T);
}

/** Two items are "the same customized product" when product + every selection + delivery option match. */
function fingerprint(item: Pick<CartItem, 'productId' | 'customization' | 'uploadedFiles' | 'deliveryOption'>): string {
  const fileFingerprint = Object.fromEntries(
    Object.entries(item.uploadedFiles ?? {}).map(([key, file]) => [key, file?.previewUrl ?? null]),
  );
  return JSON.stringify({
    productId: item.productId,
    customization: sortKeys(item.customization ?? {}),
    uploadedFiles: sortKeys(fileFingerprint),
    deliveryOption: item.deliveryOption ?? '',
  });
}

/** Adds a new item, merging quantity into an existing matching entry instead of duplicating it. */
export function addOrIncrementCartItem(items: CartItem[], newItem: CartItem): CartItem[] {
  const fp = fingerprint(newItem);
  const existingIndex = items.findIndex((it) => fingerprint(it) === fp);
  if (existingIndex >= 0) {
    const updated = [...items];
    updated[existingIndex] = {
      ...updated[existingIndex],
      quantity: updated[existingIndex].quantity + newItem.quantity,
    };
    return updated;
  }
  return [...items, newItem];
}

/** Replaces the item at cartId (used by the Edit flow), re-merging into a duplicate if the edit now matches another entry. */
export function replaceCartItem(items: CartItem[], cartId: string, updatedItem: CartItem): CartItem[] {
  const withoutOld = items.filter((it) => it.cartId !== cartId);
  return addOrIncrementCartItem(withoutOld, updatedItem);
}

export function removeCartItem(items: CartItem[], cartId: string): CartItem[] {
  return items.filter((it) => it.cartId !== cartId);
}

/**
 * Parses display strings like "₹499", "₹1,499 – ₹2,999", or "Rs. 299.00"
 * into a single number (takes the first figure). Matches must start with a
 * digit — a naive `[\d.]+` would match the stray "." in "Rs." before ever
 * reaching the real number and return NaN.
 */
export function parsePriceString(price: string): number {
  const match = price.replace(/,/g, '').match(/\d+(\.\d+)?/);
  return match ? parseFloat(match[0]) : 0;
}

function generateCartId(): string {
  return `cart_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function buildCartItem(input: {
  productId: string;
  slug: string;
  category: string;
  productName: string;
  price: number;
  quantity: number;
  image: string;
  route: string;
  customization?: Record<string, string | number | boolean>;
  uploadedFiles?: Record<string, UploadedFile>;
  deliveryOption?: string;
  /** Pass the original cartId when this call represents an edit of an existing item. */
  cartId?: string;
}): CartItem {
  return {
    cartId: input.cartId ?? generateCartId(),
    productId: input.productId,
    slug: input.slug,
    category: input.category,
    productName: input.productName,
    price: input.price,
    quantity: input.quantity,
    image: input.image,
    route: input.route,
    customization: input.customization ?? {},
    uploadedFiles: input.uploadedFiles ?? {},
    deliveryOption: input.deliveryOption ?? 'Standard Delivery',
    createdAt: new Date().toISOString(),
  };
}
