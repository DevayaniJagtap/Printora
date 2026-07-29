'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { faqs } from '../embroideredLaptopBagData';

export default function ELBFAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Support</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
        Frequently Asked Questions
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        Everything you need to know about ordering custom embroidered laptop bags from Printora.
      </p>

      <div className="mt-8 divide-y divide-blue-50">
        {faqs.map((faq, i) => {
          const isOpen = openIdx === i;
          return (
            <div key={faq.question}>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-4 py-4 text-left"
              >
                <span className={`text-[15px] font-medium leading-snug transition-colors ${isOpen ? 'text-blue-600' : 'text-slate-800'}`}>
                  {faq.question}
                </span>
                <span className={`mt-0.5 flex-none transition-colors ${isOpen ? 'text-blue-600' : 'text-slate-400'}`}>
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              {isOpen && (
                <p className="pb-4 text-[14px] leading-7 text-slate-500">{faq.answer}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
