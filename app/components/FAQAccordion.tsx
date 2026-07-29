'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '@/app/data/products/customDressShirts';

export default function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <div className="space-y-2">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={i}
            className={`overflow-hidden rounded-[16px] border transition-colors duration-200 ${
              isOpen ? 'border-[#2563EB]/40 bg-[#EFF6FF]/60' : 'border-[#E2E8F0] bg-white'
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-[14px] font-semibold text-[#0F172A]">{item.question}</span>
              <ChevronDown
                className={`h-4 w-4 flex-none text-[#2563EB] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <div
              className="overflow-hidden transition-all duration-300 ease-in-out"
              style={{ maxHeight: isOpen ? '500px' : '0px', opacity: isOpen ? 1 : 0 }}
            >
              <p className="px-5 pb-5 text-[14px] leading-7 text-[#475569]">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
