'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '../visitingCardsData';

export default function FAQSection({ faqs }: { faqs: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Common questions</p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-950">FAQ</h2>
      <div className="mt-6 space-y-3">
        {faqs.map(({ q, a }, i) => {
          const isOpen = open === i;
          return (
            <div key={i}
              className={`overflow-hidden rounded-2xl border transition-colors ${isOpen ? 'border-blue-200 bg-blue-50' : 'border-slate-200 bg-white'}`}>
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                <span className="text-sm font-semibold leading-snug text-slate-900">{q}</span>
                <ChevronDown className={`h-5 w-5 flex-none text-blue-600 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`grid transition-all duration-200 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-7 text-slate-600">{a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
