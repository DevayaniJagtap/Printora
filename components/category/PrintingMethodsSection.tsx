'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import type { PrintingMethodsSection as TSection } from '@/types/category-page';

export default function PrintingMethodsSection({ data }: { data: TSection }) {
  const [active, setActive] = useState(0);
  const method = data.methods[active];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-[32px] font-extrabold tracking-tight text-slate-950 sm:text-[40px]">
            {data.title}
          </h2>
          {data.subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-8 text-slate-600">
              {data.subtitle}
            </p>
          )}
        </div>

        {/* Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {data.methods.map((m, i) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActive(i)}
              className={`relative rounded-full px-5 py-2 text-[13px] font-semibold transition ${
                active === i
                  ? 'bg-[#2563EB] text-white shadow-lg shadow-blue-600/30'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={method.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
            className="grid grid-cols-1 items-center gap-12 rounded-3xl border border-slate-200 bg-slate-50 p-8 lg:grid-cols-2 lg:p-12"
          >
            {/* Image */}
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={method.image}
                alt={method.label}
                className="h-[320px] w-full object-cover lg:h-[380px]"
              />
              <div
                className="absolute bottom-4 left-4 rounded-xl px-4 py-2"
                style={{ backgroundColor: method.accent }}
              >
                <p className="text-[11px] font-bold uppercase tracking-widest text-white">{method.label}</p>
                <p className="text-[13px] font-semibold text-white">{method.tagline}</p>
              </div>
            </div>

            {/* Content */}
            <div>
              <h3 className="text-[26px] font-extrabold text-slate-950">{method.label}</h3>
              <p className="mt-1 text-[15px] font-medium" style={{ color: method.accent }}>{method.tagline}</p>
              <p className="mt-5 text-[15px] leading-8 text-slate-600">{method.description}</p>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.18em] text-slate-500">Best For</p>
                  <ul className="space-y-2">
                    {method.bestFor.map((bf) => (
                      <li key={bf} className="flex items-start gap-2 text-[14px] text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        {bf}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.18em] text-slate-500">Specs</p>
                  <ul className="space-y-2">
                    {method.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2 text-[14px] text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
