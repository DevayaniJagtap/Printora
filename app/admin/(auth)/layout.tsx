import type React from 'react';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';

/**
 * Unauthenticated shell for /admin/login, /admin/register, /admin/forgot-password,
 * /admin/reset-password. proxy.ts already redirects a signed-in admin away from
 * these paths before this ever renders, so this layout stays purely presentational.
 */
export default function AdminAuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0B1220] px-4 py-12">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-40 -right-32 h-[480px] w-[480px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-[480px] w-[480px] rounded-full bg-indigo-600/15 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[440px]">{children}</div>
    </div>
  );
}
