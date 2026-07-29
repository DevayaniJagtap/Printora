'use client';

import { uploadDesignFile } from '@/actions/upload';
import type { UploadedFile } from '@/lib/cart';

/**
 * Ensures a file selected in the browser is backed by a real, small server
 * URL before it goes anywhere near a cart/order Server Action. A file whose
 * previewUrl is still a base64 data: URL (freshly picked via FileReader, or
 * just produced by the design editor's canvas export) gets uploaded now;
 * one that's already a real URL (e.g. restored while editing an existing
 * cart item) passes through untouched.
 */
export async function uploadIfNeeded(file: UploadedFile | null): Promise<UploadedFile | null> {
  if (!file) return null;
  if (!file.previewUrl.startsWith('data:')) return file;

  const guarded = await uploadDesignFile(file.previewUrl, file.name);
  if (!guarded.ok) return null; // not signed in — the subsequent add-to-cart call surfaces this the same way it always has

  if (!guarded.data.success) {
    // A real, actionable failure (e.g. file too large) — don't silently drop
    // the design and let the user think it was attached.
    window.alert(guarded.data.error);
    return null;
  }

  return guarded.data.data;
}
