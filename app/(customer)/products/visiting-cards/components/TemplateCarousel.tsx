'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { TemplateCard } from '../visitingCardsData';

/* ─── Single template card ─────────────────────────────── */

function TemplateCardItem({ template }: { template: TemplateCard }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tooltip, setTooltip] = useState<number | null>(null);
  const active = template.variants[activeIdx];

  return (
    <article
      className="group flex-none rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden
                 transition-shadow duration-200 hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
      style={{ width: 280, minWidth: 280 }}
    >
      {/* ── Image area — 75% of card height ── */}
      <div className="relative overflow-hidden rounded-t-2xl bg-slate-100" style={{ height: 390 }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.image + activeIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
          >
            <Image
              src={active.image}
              alt={`${template.name} – ${active.colorName}`}
              fill
              sizes="(max-width: 640px) 100vw, 280px"
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Info area — 25% of card height ── */}
      <div className="flex flex-col gap-2 px-4 py-3" style={{ height: 130 }}>
        {/* Color circles */}
        <div className="flex items-center gap-2 flex-wrap">
          {template.variants.map((v, i) => (
            <div key={v.colorName} className="relative">
              <motion.button
                type="button"
                aria-label={v.colorName}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{ scale: activeIdx === i ? 1.1 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                onClick={() => setActiveIdx(i)}
                onMouseEnter={() => setTooltip(i)}
                onMouseLeave={() => setTooltip(null)}
                className="relative h-6 w-6 rounded-full border-2 transition-colors duration-150"
                style={{
                  backgroundColor: v.color,
                  borderColor: activeIdx === i ? '#2563EB' : 'transparent',
                  outline: activeIdx === i ? '2px solid #2563EB' : '2px solid transparent',
                  outlineOffset: 1,
                }}
              />
              {/* Tooltip */}
              {tooltip === i && (
                <div
                  className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap
                             rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white shadow-lg z-20
                             pointer-events-none"
                >
                  {v.colorName}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Template name */}
        <p className="text-sm font-semibold leading-tight text-slate-900 truncate">
          {template.name}
        </p>
        <p className="text-xs text-slate-500">{active.colorName}</p>
      </div>
    </article>
  );
}

/* ─── Carousel wrapper ─────────────────────────────────── */

export default function TemplateCarousel({ templates }: { templates: TemplateCard[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') =>
    ref.current?.scrollBy({ left: dir === 'left' ? -300 : 300, behavior: 'smooth' });

  return (
    <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
            Design library
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Explore Most Popular Templates
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* Desktop nav arrows */}
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-blue-100
                       bg-white text-slate-600 shadow-sm transition hover:border-blue-300 hover:text-blue-700 md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-blue-100
                       bg-white text-slate-600 shadow-sm transition hover:border-blue-300 hover:text-blue-700 md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <button
            type="button"
            className="rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold
                       text-blue-700 transition hover:bg-blue-50"
          >
            Browse All
          </button>
        </div>
      </div>

      {/* Cards track */}
      <div
        ref={ref}
        className="flex gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {templates.map((tpl) => (
          <div key={tpl.id} style={{ scrollSnapAlign: 'start' }}>
            <TemplateCardItem template={tpl} />
          </div>
        ))}
      </div>

      {/* Mobile arrows */}
      <div className="mt-4 flex justify-center gap-3 md:hidden">
        <button
          type="button"
          onClick={() => scroll('left')}
          aria-label="Scroll left"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-100
                     bg-white text-slate-600 shadow-sm transition hover:border-blue-300"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => scroll('right')}
          aria-label="Scroll right"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-100
                     bg-white text-slate-600 shadow-sm transition hover:border-blue-300"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
