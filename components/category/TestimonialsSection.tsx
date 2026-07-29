'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import type { TestimonialsSection as TSection } from '@/types/category-page';

export default function TestimonialsSection({ data }: { data: TSection }) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-[32px] font-extrabold tracking-tight text-slate-950 sm:text-[40px]">
            {data.title}
          </h2>
          {data.subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-8 text-slate-600">
              {data.subtitle}
            </p>
          )}
        </div>

        {/* Summary stats */}
        {data.stats && data.stats.length > 0 && (
          <div className="mb-12 grid grid-cols-3 gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-8">
            {data.stats.map((s) => (
              <div key={s.id} className="text-center">
                <p className="text-[28px] font-black text-[#2563EB]">{s.value}</p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.12em] text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((rev, i) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] as const }}
              className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <Quote className="absolute right-5 top-5 h-8 w-8 text-slate-100" />

              <div className="flex items-center gap-0.5 text-amber-400">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} className={`h-3.5 w-3.5 ${s <= rev.rating ? 'fill-current' : 'text-slate-200 fill-slate-200'}`} />
                ))}
              </div>
              <p className="mt-4 flex-1 text-[15px] leading-7 text-slate-700">"{rev.review}"</p>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <img
                  src={rev.imageUrl}
                  alt={rev.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-[15px] font-bold text-slate-900">{rev.name}</p>
                  <p className="text-[13px] text-slate-500">{rev.role}, {rev.company}</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-[13px] font-semibold text-slate-500">{rev.date}</p>
                  <p className="text-[12px] text-slate-400">Order: {rev.orderQty} pcs</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
