'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { FilterDefinition, ActiveFilters } from '@/types/category-page';

interface Props {
  group: FilterDefinition;
  active: ActiveFilters;
  onToggle: (key: string, value: string) => void;
}

export default function FilterGroup({ group, active, onToggle }: Props) {
  const [open, setOpen] = useState(true);
  const selected = active[group.key] ?? [];

  return (
    <div className="border-b border-slate-100 pb-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-2 text-[15px] font-semibold text-slate-900"
      >
        {group.label}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="h-4 w-4 text-slate-500" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className={`mt-2 ${group.type === 'size' ? 'flex flex-wrap gap-2' : 'space-y-2'}`}>
              {group.options.map((opt) => {
                const isActive = selected.includes(opt.value);

                if (group.type === 'size') {
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onToggle(group.key, opt.value)}
                      className={`rounded-lg border px-3 py-1.5 text-[13px] font-semibold transition ${
                        isActive
                          ? 'border-blue-500 bg-blue-500 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                }

                return (
                  <label key={opt.id} className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type={group.type === 'radio' ? 'radio' : 'checkbox'}
                      checked={isActive}
                      onChange={() => onToggle(group.key, opt.value)}
                      className="h-4 w-4 rounded border-slate-300 accent-blue-600"
                    />
                    <span className="text-[14px] text-slate-700">{opt.label}</span>
                    {opt.count !== undefined && (
                      <span className="ml-auto text-[12px] text-slate-400">{opt.count}</span>
                    )}
                  </label>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
