'use client';

import type { UploadedFile } from '@/lib/cart';
import type { Result } from '@/types/result';

type UploadResponse = Result<UploadedFile> | { authRequired: true };

export function parseUploadResponseBody(body: string): UploadResponse {
  if (!body) {
    return { success: false, error: 'Upload failed. Please try again.' };
  }

  try {
    return JSON.parse(body) as UploadResponse;
  } catch {
    return { success: false, error: 'Upload failed. Please try again.' };
  }
}

export class UploadFailedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UploadFailedError';
  }
}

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

  const blob = await fetch(file.previewUrl).then((res) => res.blob());
  const formData = new FormData();
  formData.append('file', blob, file.name);

  const response = await fetch('/api/uploads/design', {
    method: 'POST',
    credentials: 'same-origin',
    body: formData,
  });

  const text = await response.text();
  const result = parseUploadResponseBody(text);
  if ('authRequired' in result) return null; // not signed in — the subsequent add-to-cart call surfaces this the same way it always has

  if (!result.success) {
    throw new UploadFailedError(result.error);
  }

  return result.data;
}
