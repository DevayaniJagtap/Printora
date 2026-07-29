'use server';

/* ─────────────────────────────────────────────────────────────
   Printora – File upload Server Action
   Accepts a base64 data URL from the client, writes the decoded
   bytes to public/uploads/ (served automatically by Next's static
   file handling — no Route Handler needed), and returns a small
   { name, previewUrl } reference. Every other Server Action
   (addToCart, updateCartItem, placeOrder, ...) then only ever
   carries that small reference, never the raw image bytes — which
   is what keeps their payloads safely under the Server Action body
   size limit.

   NOTE: this writes to the local filesystem, so it assumes a
   writable, persistent disk (fine for this project's dev/Node
   hosting setup). It will NOT work on read-only serverless
   filesystems (e.g. Vercel's production runtime) — swapping this
   for object storage (S3, Cloudinary, etc.) would be a drop-in
   replacement for just this one file if that's ever needed.
   ───────────────────────────────────────────────────────────── */

import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import { withAuth, type AuthGuarded } from '@/lib/session';
import type { UploadedFile } from '@/lib/cart';
import type { Result } from '@/types/result';

const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8MB — comfortably under the 10mb Server Action body limit

const EXTENSION_BY_MIME: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/svg+xml': 'svg',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

function generateUploadFilename(mime: string): string {
  const ext = EXTENSION_BY_MIME[mime] ?? 'png';
  const unique = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`;
  return `${unique}.${ext}`;
}

/**
 * Uploads a single data: URL and returns a small, stable reference to it.
 * Called separately from — and before — any cart/order Server Action, so
 * those never have to carry the image bytes themselves.
 */
export async function uploadDesignFile(dataUrl: string, originalName: string): Promise<AuthGuarded<Result<UploadedFile>>> {
  return withAuth(async (): Promise<Result<UploadedFile>> => {
    const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
    if (!match) {
      return { success: false, error: 'That file could not be read. Please try a different one.' };
    }
    const [, mime, base64] = match;

    let buffer: Buffer;
    try {
      buffer = Buffer.from(base64, 'base64');
    } catch {
      return { success: false, error: 'That file could not be read. Please try a different one.' };
    }

    if (buffer.byteLength > MAX_UPLOAD_BYTES) {
      return { success: false, error: 'File is too large — please upload an image under 8MB.' };
    }

    await mkdir(UPLOADS_DIR, { recursive: true });
    const filename = generateUploadFilename(mime);
    await writeFile(path.join(UPLOADS_DIR, filename), buffer);

    return { success: true, data: { name: originalName, previewUrl: `/uploads/${filename}` } };
  });
}