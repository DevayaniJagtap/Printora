import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const SESSION_COOKIE = 'printora_session';

const ADMIN_AUTH_PATHS = new Set([
  '/admin/login',
  '/admin/register',
  '/admin/forgot-password',
  '/admin/reset-password',
]);

async function getSessionRole(request: NextRequest): Promise<'user' | 'admin' | null> {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const secret = process.env.SESSION_SECRET;
  if (!token || !secret) return null;

  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret), { algorithms: ['HS256'] });
    const role = payload.role;
    return role === 'admin' || role === 'user' ? role : null;
  } catch {
    return null;
  }
}

/**
 * Gates every /admin/* request before any React rendering happens:
 * unauthenticated (or non-admin) visitors hitting a protected admin page are
 * sent to /admin/login; an already-signed-in admin hitting /admin/login,
 * /admin/register, /admin/forgot-password or /admin/reset-password is sent
 * to the dashboard instead. Doing this in Proxy (not inside the layout's
 * render) keeps the auth check out of the component tree entirely.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAuthPath = ADMIN_AUTH_PATHS.has(pathname);
  const isProtectedAdminPath = pathname === '/admin' || (pathname.startsWith('/admin/') && !isAuthPath);

  if (!isAuthPath && !isProtectedAdminPath) {
    return NextResponse.next();
  }

  const role = await getSessionRole(request);

  if (isProtectedAdminPath && role !== 'admin') {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  if (isAuthPath && role === 'admin') {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};
