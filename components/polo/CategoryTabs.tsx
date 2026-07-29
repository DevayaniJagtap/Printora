'use client';

import { motion } from 'framer-motion';
import type { PoloCategory } from '@/types/polo';

interface Props {
  categories: PoloCategory[];
  active: string;
  onChange: (id: string) => void;
}

export default function CategoryTabs({ categories, active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {categories.map((cat) => {
        const isActive = cat.id === active;
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onChange(cat.id)}
            className="relative rounded-full px-4 py-2 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {isActive && (
              <motion.span
                layoutId="polo-cat-pill"
                className="absolute inset-0 rounded-full bg-[#2563EB]"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className={`relative z-10 ${isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'}`}>
              {cat.label}
              <span
                className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                  isActive ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {cat.count}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
