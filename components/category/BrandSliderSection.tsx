'use client';

import { motion } from 'framer-motion';
import type { BrandSliderData } from '@/types/category-page';

export default function BrandSliderSection({ data }: { data: BrandSliderData }) {
  // Double the array for seamless loop
  const doubled = [...data.brands, ...data.brands];

  return (
    <section className="overflow-hidden border-y border-slate-200 bg-white py-10">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          {data.label}
        </p>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white" />

        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex min-w-max gap-12 px-12"
        >
          {doubled.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="whitespace-nowrap text-[15px] font-bold text-slate-400 transition hover:text-slate-700"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
