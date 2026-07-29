'use server';

/* ─────────────────────────────────────────────────────────────
   Printora Admin – Product Image Management
   Reuses the existing upload system (actions/upload.ts's
   uploadDesignFile) for the actual file write — this file only adds
   the admin-specific pieces on top: strict image-only type/size
   validation, writing the resulting URL onto Category.products[]
   (the same field ProductForm's full-form save already writes to),
   and deleting the previous local file once the new one is live so
   replaced images don't pile up in public/uploads forever.
   ───────────────────────────────────────────────────────────── */

import { unlink } from 'fs/promises';
import path from 'path';
import { dbConnect } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/admin';
import { Category } from '@/models/Category';
import { uploadDesignFile } from '@/actions/upload';
import { logActivity } from '@/actions/admin/activity';
import type { Result } from '@/types/result';

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB — tighter than the general 8MB design-upload cap; this is a catalog thumbnail, not a print file
const ALLOWED_IMAGE_MIME = new Set(['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/gif', 'image/svg+xml']);

/** Re-checked server-side even though the picker/client already filter — client checks are trivially bypassable. */
function validateImageDataUrl(dataUrl: string): string | null {
  const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
  if (!match) return 'That file could not be read. Please try a different image.';

  const [, mime, base64] = match;
  if (!ALLOWED_IMAGE_MIME.has(mime)) return 'Please upload a PNG, JPEG, WEBP, GIF, or SVG image.';

  const approxBytes = Math.ceil((base64.length * 3) / 4);
  if (approxBytes > MAX_IMAGE_BYTES) return 'Image is too large — please upload a file under 5MB.';

  return null;
}

/** Deletes a previously-uploaded local file. No-ops for anything not under /uploads/ (seed/static images must never be touched). */
async function deleteLocalUpload(previewUrl: string | undefined): Promise<void> {
  if (!previewUrl || !previewUrl.startsWith('/uploads/')) return;
  try {
    await unlink(path.join(process.cwd(), 'public', previewUrl));
  } catch {
    // Already gone or never existed on disk — nothing to clean up.
  }
}

export interface ProductImageResult {
  imageUrl: string;
}

/**
 * Uploads a new image and immediately writes it onto the product —
 * independent of the rest of ProductForm's fields, so changing just the
 * image doesn't require resubmitting the whole edit form.
 */
export async function updateProductImage(
  categorySlug: string,
  productId: string,
  imageDataUrl: string,
  productName: string,
): Promise<Result<ProductImageResult>> {
  const session = await requireAdmin();

  const validationError = validateImageDataUrl(imageDataUrl);
  if (validationError) return { success: false, error: validationError };

  await dbConnect();

  const existing = await Category.findOne(
    { slug: categorySlug, 'products.id': productId },
    { 'products.$': 1 },
  ).lean();
  const existingProduct = existing?.products?.[0] as { imageUrl?: string } | undefined;
  if (!existingProduct) return { success: false, error: 'Product not found.' };

  const guarded = await uploadDesignFile(imageDataUrl, `${productId}.png`);
  if (!guarded.ok) return { success: false, error: 'Your session has expired. Please sign in again.' };
  if (!guarded.data.success) return { success: false, error: guarded.data.error };

  const imageUrl = guarded.data.data.previewUrl;

  const result = await Category.updateOne(
    { slug: categorySlug, 'products.id': productId },
    { $set: { 'products.$.imageUrl': imageUrl, 'products.$.imageAlt': productName } },
  );
  if (result.matchedCount === 0) return { success: false, error: 'Product not found.' };

  await deleteLocalUpload(existingProduct.imageUrl);
  await logActivity(session.userId, 'product_edited', productName, 'Image updated');

  return { success: true, data: { imageUrl } };
}
