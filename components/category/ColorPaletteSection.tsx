'use client';

import { motion } from 'framer-motion';
import type { ColorPaletteSection as TSection } from '@/types/category-page';

export default function ColorPaletteSection({ data }: { data: TSection }) {
  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-[32px] font-extrabold tracking-tight text-slate-950 sm:text-[38px]">
            {data.title}
          </h2>
          {data.subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-8 text-slate-600">
              {data.subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-5 gap-4 sm:grid-cols-8 lg:grid-cols-10">
          {data.colors.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.35, delay: i * 0.035, ease: [0.22, 1, 0.36, 1] as const }}
              className="flex flex-col items-center gap-2"
            >
              <div
                className={`h-10 w-10 rounded-full shadow-md transition-transform hover:scale-110 ${c.hasBorder ? 'border border-slate-300' : ''}`}
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
              <span className="text-center text-[10px] font-semibold text-slate-600 leading-snug">{c.name}</span>
            </motion.div>
          ))}
        </div>

        {data.note && (
          <p className="mt-10 text-center text-[14px] leading-7 text-slate-500">{data.note}</p>
        )}
      </div>
    </section>
  );
}
