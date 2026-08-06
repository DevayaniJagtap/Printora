'use client';

/* ─────────────────────────────────────────────────────────────
   Printora – Shared "Add to Cart" submission flow
   Every customizable product page (UniversalCustomizer and the
   handful of legacy hand-built product pages) was calling
   uploadIfNeeded() + buildCartItem() + addItem()/updateItem() with
   its own copy-pasted handleAddToCart(), none of which caught
   errors — an upload failure or an unexpected exception from
   addItem()/updateItem() would reject silently (or surface as an
   uncaught error), leaving the user stuck with no feedback and no
   navigation to /cart. This one function is now the single place
   that logic lives, so every product behaves identically.
   ───────────────────────────────────────────────────────────── */

import { UploadFailedError, uploadIfNeeded } from '@/lib/uploadIfNeeded';
import { buildCartItem, type UploadedFile } from '@/lib/cart';

export interface SubmitCartItemInput {
  cartId?: string;
  productId: string;
  slug: string;
  category: string;
  productName: string;
  price: number;
  quantity: number;
  image: string;
  route: string;
  customization?: Record<string, string | number | boolean>;
  /** e.g. { logo: logoFile, design: designFile } — entries that are `null`/not yet uploaded are skipped. */
  files?: Record<string, UploadedFile | null | undefined>;
  deliveryOption?: string;
  addItem: (item: ReturnType<typeof buildCartItem>) => Promise<boolean>;
  updateItem: (cartId: string, item: ReturnType<typeof buildCartItem>) => Promise<boolean>;
}

export interface SubmitCartItemResult {
  ok: boolean;
  /** Set only for a genuine, actionable failure the user should be told about. */
  error?: string;
}

/**
 * Uploads any pending files, builds the cart item, and adds/updates it —
 * never throws. On success the caller should navigate to /cart; on
 * failure `error` (when present) should be shown to the user so the
 * workflow never just silently stops.
 */
export async function submitCartItem(input: SubmitCartItemInput): Promise<SubmitCartItemResult> {
  try {
    const uploadedEntries = await Promise.all(
      Object.entries(input.files ?? {}).map(
        async ([key, file]) => [key, await uploadIfNeeded(file ?? null)] as const,
      ),
    );
    const uploadedFiles = Object.fromEntries(
      uploadedEntries.filter((entry): entry is [string, UploadedFile] => entry[1] !== null),
    );

    const cartItem = buildCartItem({
      cartId: input.cartId,
      productId: input.productId,
      slug: input.slug,
      category: input.category,
      productName: input.productName,
      price: input.price,
      quantity: input.quantity,
      image: input.image,
      route: input.route,
      customization: input.customization,
      uploadedFiles,
      deliveryOption: input.deliveryOption,
    });

    const ok = input.cartId
      ? await input.updateItem(input.cartId, cartItem)
      : await input.addItem(cartItem);

    // A `false` result here means the user was redirected to sign in
    // (handled inside addItem/updateItem) — nothing further to show.
    return { ok };
  } catch (err) {
    console.error('[submitCartItem] failed:', err);
    if (err instanceof UploadFailedError) return { ok: false, error: err.message };
    return { ok: false, error: 'Something went wrong while adding this to your cart. Please try again.' };
  }
}
