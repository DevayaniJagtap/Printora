'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { popularTemplates } from '../embroideredLaptopBagData';

export default function ELBPopularTemplates() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'right' ? el.clientWidth * 0.75 : -el.clientWidth * 0.75, behavior: 'smooth' });
  };

  return (
    <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-600">
            Design inspiration
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Explore Popular Templates
          </h2>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => scrollBy('left')}
            aria-label="Scroll templates left"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-[0_4px_14px_rgba(15,23,42,0.06)] transition hover:border-blue-300 hover:text-blue-600"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy('right')}
            aria-label="Scroll templates right"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-[0_4px_14px_rgba(15,23,42,0.06)] transition hover:border-blue-300 hover:text-blue-600"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {popularTemplates.map((tpl) => (
          <article
            key={tpl.id}
            className="group min-w-[200px] max-w-[200px] flex-none cursor-pointer snap-start rounded-[1.75rem] border border-blue-100 bg-slate-50 p-3 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_12px_28px_rgba(37,99,235,0.12)]"
          >
            <div className="relative h-[180px] overflow-hidden rounded-2xl bg-white">
              <Image
                src={tpl.imageUrl}
                alt={tpl.name}
                fill
                sizes="200px"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 px-1 text-sm font-semibold leading-5 text-slate-900">{tpl.name}</p>
            <p className="mt-0.5 px-1 text-xs text-blue-600 font-medium">Use Template</p>
          </article>
        ))}
      </div>

      {/* Mobile controls */}
      <div className="mt-4 flex items-center justify-center gap-3 md:hidden">
        <button type="button" onClick={() => scrollBy('left')} aria-label="Scroll left"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-600">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => scrollBy('right')} aria-label="Scroll right"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-600">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
