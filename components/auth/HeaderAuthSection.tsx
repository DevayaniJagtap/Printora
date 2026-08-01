'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, LogOut, Package, Palette, Settings, User, UserCircle } from 'lucide-react';
import { Heart } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const menuLinks = [
  { href: '/account', label: 'My Profile', Icon: UserCircle },
  { href: '/account/orders', label: 'My Orders', Icon: Package },
  { href: '/favourites', label: 'Wishlist', Icon: Heart },
  { href: '/account/saved-designs', label: 'Saved Designs', Icon: Palette },
  { href: '/account/edit', label: 'Account Settings', Icon: Settings },
];

function Avatar({ name, image, size }: { name: string; image?: string | null; size: number }) {
  if (image) {
    return (
      <Image
        src={image}
        alt={name}
        width={size}
        height={size}
        className="flex-none rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <span
      className="flex flex-none items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB]"
      style={{ width: size, height: size }}
    >
      <User className="h-3 w-3" />
    </span>
  );
}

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
          <Avatar name={currentUser.name} image={currentUser.image} size={20} />
          {currentUser.name}
          <ChevronDown className={`h-3 w-3 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-full z-50 mt-1.5 w-52 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white py-1.5 shadow-lg">
            <div className="flex items-center gap-2.5 border-b border-[#F1F5F9] px-4 py-2.5">
              <Avatar name={currentUser.name} image={currentUser.image} size={32} />
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-[#0F172A]">{currentUser.name}</p>
                <p className="truncate text-[12px] text-[#94A3B8]">{currentUser.email}</p>
              </div>
            </div>
            {menuLinks.map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#2563EB]"
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                signOut();
              }}
              className="flex w-full items-center gap-2 border-t border-[#F1F5F9] px-4 py-2.5 text-left text-[13px] text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#2563EB]"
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
      <Avatar name={currentUser.name} image={currentUser.image} size={20} />
    </Link>
  );
}
