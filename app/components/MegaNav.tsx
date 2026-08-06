'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { navCategories, type NavCategory } from './navData';

/* ── Mega menu panel ──────────────────────────────────── */

function MegaPanel({ category }: { category: NavCategory }) {
  const colCount = category.sections.length + (category.featured ? 1 : 0);
  const gridCols =
    colCount <= 3 ? 'grid-cols-3' :
    colCount === 4 ? 'grid-cols-4' :
    colCount === 5 ? 'grid-cols-5' : 'grid-cols-6';

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="absolute left-0 top-full z-50 w-screen border-t border-[#E5E7EB] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.10)]"
      style={{ marginLeft: 'calc(-1 * var(--nav-offset, 0px))' }}
    >
      <div className="w-full px-6 py-8 lg:px-10">
        <div className={`grid gap-8 ${gridCols}`}>
          {category.sections.map((section) => (
            <div key={section.title}>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                {section.title}
              </p>
              <ul className="space-y-2.5">
                {section.items.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={`/${item.slug}`}
                      className="group flex items-center gap-1 text-[15px] text-[#111827] transition-colors hover:text-[#009FE3]"
                    >
                      <span className="border-b border-transparent group-hover:border-[#009FE3] transition-all">
                        {item.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Featured card */}
          {category.featured && (
            <div className="overflow-hidden rounded-2xl border border-[#E5E7EB]">
              <div className="relative h-36 w-full overflow-hidden bg-slate-100">
                <Image
                  src={category.featured.image}
                  alt={category.featured.title}
                  fill
                  sizes="220px"
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover transition duration-300 hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="text-[15px] font-semibold text-[#111827]">
                  {category.featured.title}
                </p>
                <Link
                  href={category.featured.href}
                  className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#009FE3] px-4 py-1.5
                             text-[14px] font-semibold text-white transition hover:bg-sky-500"
                >
                  {category.featured.button}
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Desktop tab ──────────────────────────────────────── */

function DesktopTab({
  category,
  isActive,
  onEnter,
  onLeave,
}: {
  category: NavCategory;
  isActive: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const hasDropdown = category.sections.length > 0;
  const resolvedHref = category.href ?? `/category/${category.slug}`;

  return (
    <div
      className={`relative flex-1 min-w-0 transition-colors duration-150
        ${isActive ? 'bg-[#F0F9FF]' : 'hover:bg-[#F8FAFC]'}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <Link
        href={resolvedHref}
        className={`flex flex-col items-center justify-center text-center gap-1 min-h-[80px] px-3 py-3
                    text-[15px] font-semibold leading-[1.3] transition-colors duration-150
                    ${isActive ? 'text-[#009FE3]' : 'text-[#111827] hover:text-[#009FE3]'}`}
      >
        <span className="line-clamp-2">{category.name}</span>
        {hasDropdown && (
          <ChevronDown
            className={`h-3.5 w-3.5 flex-none transition-transform duration-200 ${isActive ? 'rotate-180 text-[#009FE3]' : 'text-slate-400'}`}
          />
        )}
      </Link>
      {/* Animated accent underline */}
      <AnimatePresence>
        {isActive && (
          <motion.span
            layoutId="nav-underline"
            className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-sm bg-[#009FE3]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 0.18 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Mobile accordion item ────────────────────────────── */

function MobileAccordionItem({ category, onClose }: { category: NavCategory; onClose: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#E5E7EB]">
      <button
        type="button"
        className="flex w-full items-center justify-between px-5 py-4 text-left text-[15px] font-medium text-[#111827]"
        onClick={() => setOpen((p) => !p)}
      >
        {category.name}
        <ChevronDown
          className={`h-4 w-4 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="space-y-4 px-5 pb-5">
              {category.sections.map((section) => (
                <div key={section.title}>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    {section.title}
                  </p>
                  <ul className="space-y-2.5">
                    {section.items.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={`/${item.slug}`}
                          onClick={onClose}
                          className="text-[15px] text-[#111827] hover:text-[#009FE3]"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Main MegaNav ─────────────────────────────────────── */

export default function MegaNav() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeCategory = navCategories.find((c) => c.id === activeId) ?? null;

  const handleEnter = (id: string) => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setActiveId(id);
  };

  const handleLeave = () => {
    leaveTimer.current = setTimeout(() => setActiveId(null), 100);
  };

  /* Close on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveId(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  /* Lock body scroll when mobile drawer open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <nav
      ref={navRef}
      className="relative z-40 w-full border-b border-[#E5E7EB] bg-white"
      onMouseLeave={handleLeave}
    >
      {/* ── Desktop bar ── */}
      <div className="hidden w-full items-stretch md:flex">
        {navCategories.map((cat) => (
          <DesktopTab
            key={cat.id}
            category={cat}
            isActive={activeId === cat.id}
            onEnter={() => { if (cat.sections.length > 0) handleEnter(cat.id); }}
            onLeave={handleLeave}
          />
        ))}
      </div>

      {/* ── Mobile bar ── */}
      <div className="flex items-center justify-between px-4 py-3 md:hidden">
        <span className="text-[15px] font-semibold text-[#111827]">Browse Categories</span>
        <button
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((p) => !p)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* ── Desktop mega panel ── */}
      <AnimatePresence>
        {activeCategory && (
          <div
            onMouseEnter={() => handleEnter(activeCategory.id)}
            onMouseLeave={handleLeave}
          >
            <MegaPanel category={activeCategory} />
          </div>
        )}
      </AnimatePresence>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/30 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-y-0 left-0 z-50 w-[85vw] max-w-sm overflow-y-auto bg-white shadow-xl md:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
                <span className="text-[16px] font-bold text-[#111827]">All Categories</span>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {navCategories.map((cat) =>
                cat.sections.length > 0 ? (
                  <MobileAccordionItem
                    key={cat.id}
                    category={cat}
                    onClose={() => setMobileOpen(false)}
                  />
                ) : (
                  <Link
                    key={cat.id}
                    href={cat.href ?? `/category/${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="block border-b border-[#E5E7EB] px-5 py-4 text-[15px] font-medium text-[#111827] hover:text-[#009FE3]"
                  >
                    {cat.name}
                  </Link>
                )
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
