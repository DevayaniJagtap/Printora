import { put } from '@vercel/blob';
import { getSession } from '@/lib/session';
import type { UploadedFile } from '@/lib/cart';
import type { Result } from '@/types/result';

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

export const runtime = 'nodejs';

const EXTENSION_BY_MIME: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/svg+xml': 'svg',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

function jsonResponse<T>(body: T, status = 200): Response {
  return Response.json(body, { status });
}

function generateUploadFilename(mime: string): string {
  const ext = EXTENSION_BY_MIME[mime] ?? 'png';
  const unique = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`;
  return `${unique}.${ext}`;
}

function safeOriginalName(name: string): string {
  return name.replace(/[^\w.-]/g, '_').replace(/^_+|_+$/g, '') || 'design-upload';
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return jsonResponse({ authRequired: true }, 401);
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse<Result>({ success: false, error: 'That file could not be read. Please try again.' }, 400);
  }

  const uploaded = formData.get('file');
  if (!(uploaded instanceof File)) {
    return jsonResponse<Result>({ success: false, error: 'Please choose an image to upload.' }, 400);
  }

  const mime = uploaded.type;
  if (!EXTENSION_BY_MIME[mime]) {
    return jsonResponse<Result>({ success: false, error: 'Please upload a PNG, JPG, SVG, WebP, or GIF image.' }, 400);
  }

  if (uploaded.size > MAX_UPLOAD_BYTES) {
    return jsonResponse<Result>({ success: false, error: 'File is too large - please upload an image under 8MB.' }, 400);
  }

  const buffer = Buffer.from(await uploaded.arrayBuffer());
  const filename = generateUploadFilename(mime);
  const blob = await put(`designs/${filename}`, buffer, {
    access: 'private',
    contentType: mime,
    addRandomSuffix: false,
  });

  const previewPath = `/api/uploads/design/preview?pathname=${encodeURIComponent(blob.pathname)}`;

  const result: Result<UploadedFile> = {
    success: true,
    data: {
      name: safeOriginalName(uploaded.name),
      previewUrl: previewPath,
    },
  };

  return jsonResponse(result);
}
