'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { PoloFaq } from '@/types/polo';

interface Props {
  faqs: PoloFaq[];
}

export default function FAQ({ faqs }: Props) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">Frequently Asked</p>
          <h2 className="mt-2 text-[34px] font-extrabold tracking-[-0.02em] text-slate-950 sm:text-[40px]">
            Questions & Answers
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[16px] text-slate-500">
            Everything you need to know before placing your custom polo order.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen ? 'border-blue-200 bg-blue-50/40' : 'border-slate-200 bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : faq.id)}
                  className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className={`text-[15px] font-semibold leading-snug ${isOpen ? 'text-blue-800' : 'text-slate-900'}`}>
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0 pt-0.5"
                  >
                    <ChevronDown className={`h-5 w-5 ${isOpen ? 'text-blue-600' : 'text-slate-400'}`} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-[14px] leading-7 text-slate-600">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-6 text-center"
        >
          <p className="text-[15px] font-semibold text-blue-900">Still have questions?</p>
          <p className="mt-1 text-[14px] text-blue-700">Our team replies within 2 hours on business days.</p>
          <button
            type="button"
            className="mt-4 rounded-xl bg-[#2563EB] px-6 py-2.5 text-[14px] font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Chat with Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}
