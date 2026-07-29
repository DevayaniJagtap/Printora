'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Bell, ChevronDown, LogOut, User, UserCircle } from 'lucide-react';
import { adminSignOut } from '@/actions/admin/auth';

export default function AdminTopbar({
  adminName,
  adminEmail,
  notificationCount,
}: {
  adminName: string;
  adminEmail: string;
  notificationCount: number;
}) {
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

  return (
    <header className="flex h-16 flex-none items-center justify-end gap-3 border-b border-[#E2E8F0] bg-white px-6">
      {/* Notifications */}
      <Link
        href="/admin/notifications"
        aria-label={notificationCount > 0 ? `${notificationCount} notifications` : 'Notifications'}
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#475569] transition hover:bg-[#F1F5F9] hover:text-[#2563EB]"
      >
        <Bell className="h-4.5 w-4.5" />
        {notificationCount > 0 && (
          <span className="absolute right-1.5 top-1.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
            {notificationCount > 99 ? '99+' : notificationCount}
          </span>
        )}
      </Link>

      <div className="h-6 w-px bg-[#E2E8F0]" />

      {/* Admin profile */}
      <div ref={menuRef} className="relative">
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          className="flex items-center gap-2.5 rounded-full py-1 pl-1.5 pr-2.5 transition hover:bg-[#F1F5F9]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
            <User className="h-4 w-4" />
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-[13px] font-semibold leading-tight text-[#0F172A]">{adminName}</span>
            <span className="block text-[11px] leading-tight text-[#94A3B8]">Administrator</span>
          </span>
          <ChevronDown className={`h-3.5 w-3.5 text-[#94A3B8] transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white py-1.5 shadow-lg">
            <div className="border-b border-[#F1F5F9] px-4 py-2.5">
              <p className="truncate text-[13px] font-semibold text-[#0F172A]">{adminName}</p>
              <p className="truncate text-[12px] text-[#94A3B8]">{adminEmail}</p>
            </div>
            <Link
              href="/admin/profile"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#2563EB]"
            >
              <UserCircle className="h-3.5 w-3.5" />
              Admin Profile
            </Link>
            <form action={adminSignOut}>
              <button
                type="submit"
                className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#2563EB]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </form>
          </div>
        )}
      </div>
    </header>
  );
}
