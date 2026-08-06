import { get } from '@vercel/blob';
import { getSession } from '@/lib/session';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const pathname = searchParams.get('pathname');
  if (!pathname) {
    return new Response('Missing pathname', { status: 400 });
  }

  const result = await get(pathname, {
    access: 'private',
  });

  if (!result || !result.stream) {
    return new Response('Not found', { status: 404 });
  }

  return new Response(result.stream, {
    status: 200,
    headers: {
      'Content-Type': result.headers.get('content-type') ?? 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
