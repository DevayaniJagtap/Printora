import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';

const SESSION_COOKIE = 'printora_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function getSecretKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    throw new Error(
      'SESSION_SECRET is not set. Add it to .env.local (see .env.local for how to generate one).',
    );
  }

  return new TextEncoder().encode(secret);
}

interface SessionPayload {
  userId: string;
  role: 'user' | 'admin';
  [key: string]: unknown;
}

async function encrypt(payload: SessionPayload): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecretKey());
}

async function decrypt(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      algorithms: ['HS256'],
    });

    return payload as SessionPayload;
  } catch {
    return null;
  }
}

/**
 * Creates a login session.
 */
export async function createSession(
  userId: string,
  role: 'user' | 'admin',
): Promise<void> {
  const token = await encrypt({
    userId,
    role,
  });

  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    expires: new Date(Date.now() + SESSION_TTL_MS),
    path: '/',
  });
}

/**
 * Deletes the current session.
 */
export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

/**
 * Returns the logged-in user session.
 */
export const getSession = cache(async (): Promise<{
  userId: string;
  role: 'user' | 'admin';
} | null> => {
  const cookieStore = await cookies();

  const token = cookieStore.get(SESSION_COOKIE)?.value;

  const payload = await decrypt(token);

  if (!payload) return null;

  return {
    userId: payload.userId,
    role: payload.role,
  };
});

export type AuthGuarded<T> =
  | {
      ok: true;
      data: T;
    }
  | {
      ok: false;
      authRequired: true;
    };

/**
 * Protects Server Actions.
 */
export async function withAuth<T>(
  fn: (userId: string) => Promise<T>,
): Promise<AuthGuarded<T>> {
  const session = await getSession();

  if (!session) {
    return {
      ok: false,
      authRequired: true,
    };
  }

  const data = await fn(session.userId);

  return {
    ok: true,
    data,
  };
}

/**
 * Returns true if the logged-in user is an admin.
 */
export async function isAdmin(): Promise<boolean> {
  const session = await getSession();

  if (!session) return false;

  return session.role === 'admin';
}