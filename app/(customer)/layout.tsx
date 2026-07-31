import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  HelpCircle,
  Heart,
} from "lucide-react";
import MegaNav from "../components/MegaNav";
import { FavouritesProvider } from "@/components/favourites/FavouritesContext";
import { CartProvider } from "@/components/cart/CartContext";
import CartHeaderButton from "@/components/cart/CartHeaderButton";
import { AuthProvider } from "@/contexts/AuthContext";
import HeaderAuthSection from "@/components/auth/HeaderAuthSection";
import RecentlyViewedTracker from "@/components/recently-viewed/RecentlyViewedTracker";

export default function CustomerLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
    <AuthProvider>
    <FavouritesProvider>
    <CartProvider>

      <RecentlyViewedTracker />

      {/* ── Header ── */}
      <header className="sticky top-0 z-50 w-full border-b border-[#E2E8F0] bg-white shadow-sm">

        {/* Single row: Logo | Search (expands) | Favourites | Profile | Cart */}
        <div className="flex w-full items-center gap-4 px-4 py-3 md:gap-5 md:px-6 lg:px-8">
          {/* Logo — full lockup on desktop, icon only on mobile */}
          <Link href="/" className="flex flex-none items-center">
            <Image
              src="/logo/printora-logo.png"
              alt="Printora"
              width={608}
              height={192}
              priority
              className="hidden h-12 w-auto object-contain md:block"
            />
            <Image
              src="/logo/printora-icon.png"
              alt="Printora"
              width={512}
              height={512}
              priority
              className="h-9 w-9 object-contain md:hidden"
            />
          </Link>

          {/* Search — expands to fill most of the row */}
          <div className="relative min-w-0 flex-1">
            <input
              type="text"
              placeholder="Search for products, designs and more…"
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-[11px] pl-5 pr-12 text-[15px] text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
              suppressHydrationWarning
            />
            <button
              type="button"
              suppressHydrationWarning
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] transition hover:text-[#2563EB]"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>

          {/* My Favourites */}
          <Link
            href="/favourites"
            className="hidden flex-none items-center gap-1.5 rounded px-2.5 py-2 text-[14px] text-[#475569] transition hover:text-[#2563EB] md:flex"
          >
            <Heart className="h-4 w-4" />
            My Favourites
          </Link>

          {/* User Profile / Sign in */}
          <div className="hidden flex-none md:flex">
            <HeaderAuthSection variant="desktop" />
          </div>
          <HeaderAuthSection variant="mobile" />

          {/* Cart */}
          <div className="flex-none">
            <CartHeaderButton />
          </div>
        </div>

        {/* Category nav — separate row below the header */}
        <MegaNav />
      </header>

      {/* Page content */}
      <main className="w-full flex-1">{children}</main>

      {/* ── Footer ── */}
      <footer className="w-full flex-none bg-[#2F3D59] text-white">
        <div className="mx-auto max-w-[1700px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

            {/* Column 1: Brand + support message */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center">
                <Image
                  src="/logo/printora-logo-white.png"
                  alt="Printora"
                  width={608}
                  height={192}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="text-[16px] font-bold leading-7 text-white underline decoration-2 underline-offset-4">
                Easy Returns: Free Replacement or Full Refund
              </p>
              <div className="h-px w-full bg-white/15" />
              <div className="flex items-center gap-1.5 text-[14px] text-white/70">
                <HelpCircle className="h-4 w-4 text-white/70" />
                02522-669393
              </div>
            </div>

            {/* Column 2: Let us help */}
            <div className="flex flex-col gap-3">
              <h5 className="text-[15px] font-bold text-white">Let us help</h5>
              {['My Account', 'Contact us', 'Bulk Order Inquiry'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="w-fit text-[14px] text-white/70 transition hover:text-white hover:underline"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Column 3: Our Company */}
            <div className="flex flex-col gap-3">
              <h5 className="text-[15px] font-bold text-white">Our Company</h5>
              {[
                'Careers',
                'For investors',
                'For media',
                'Sustainability',
                'Annual Returns',
                'Corporate Social Responsibility',
              ].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="w-fit text-[14px] text-white/70 transition hover:text-white hover:underline"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Column 4: Our policies */}
            <div className="flex flex-col gap-3">
              <h5 className="text-[15px] font-bold text-white">Our policies</h5>
              {[
                'Terms and Conditions',
                'Privacy and Cookie Policy',
                'Copyright matters',
                'Patents & trademarks',
              ].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="w-fit text-[14px] text-white/70 transition hover:text-white hover:underline"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-14 border-t border-white/15 pt-6">
            <p className="text-[13px] text-white/60">&copy; 2026 Printora. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </CartProvider>
    </FavouritesProvider>
    </AuthProvider>
    </div>
  );
}
