'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BusinessCollectionsSection } from '@/types/category-page';

export default function BusinessCollections({ data }: { data: BusinessCollectionsSection }) {
  return (
    <section className="bg-[#F8FAFC] py-20">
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

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const }}
            >
              <Link
                href={item.href}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-[180px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                  <span
                    className="absolute bottom-3 right-3 rounded-full px-3 py-1 text-[11px] font-bold text-white"
                    style={{ backgroundColor: item.accent }}
                  >
                    {item.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-[16px] font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-6 text-slate-600">{item.subtitle}</p>
                  <div className="mt-4 flex items-center gap-1 text-[13px] font-semibold" style={{ color: item.accent }}>
                    Shop Now <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
