'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, LogOut, User, UserCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

/**
 * Replaces the header's "Sign in" link with a profile/name/logout menu once a
 * session exists. `currentUser` starts `null` on both server and first client
 * render (see AuthContext), so the signed-out markup below is always what
 * renders first — no hydration mismatch.
 */
export default function HeaderAuthSection({ variant }: { variant: 'desktop' | 'mobile' }) {
  const { currentUser, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  if (variant === 'desktop') {
    if (!currentUser) {
      return (
        <Link
          href="/signin"
          className="flex items-center gap-1 rounded px-2.5 py-1 text-[14px] text-[#475569] transition hover:text-[#2563EB]"
        >
          <User className="h-3.5 w-3.5" />
          Sign in
        </Link>
      );
    }

    return (
      <div ref={menuRef} className="relative">
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          className="flex items-center gap-1.5 rounded px-2.5 py-1 text-[14px] text-[#475569] transition hover:text-[#2563EB]"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB]">
            <User className="h-3 w-3" />
          </span>
          {currentUser.name}
          <ChevronDown className={`h-3 w-3 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-full z-50 mt-1.5 w-48 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white py-1.5 shadow-lg">
            <div className="border-b border-[#F1F5F9] px-4 py-2.5">
              <p className="truncate text-[13px] font-semibold text-[#0F172A]">{currentUser.name}</p>
              <p className="truncate text-[12px] text-[#94A3B8]">{currentUser.email}</p>
            </div>
            <Link
              href="/account"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#2563EB]"
            >
              <UserCircle className="h-3.5 w-3.5" />
              My Account
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                signOut();
              }}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#2563EB]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        )}
      </div>
    );
  }

  // Mobile — icon-only slot in the main bar (md:hidden)
  if (!currentUser) {
    return (
      <Link
        href="/signin"
        className="flex items-center gap-1 rounded p-2 text-[#475569] transition hover:text-[#2563EB] md:hidden"
        aria-label="Sign in"
      >
        <User className="h-5 w-5" />
      </Link>
    );
  }

  return (
    <Link
      href="/account"
      aria-label={`${currentUser.name}'s account`}
      title={currentUser.name}
      className="flex items-center gap-1 rounded p-2 text-[#475569] transition hover:text-[#2563EB] md:hidden"
    >
      <User className="h-5 w-5" />
    </Link>
  );
}
