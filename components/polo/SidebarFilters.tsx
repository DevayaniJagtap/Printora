'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { FilterGroup, ActiveFilters } from '@/types/polo';

interface Props {
  groups: FilterGroup[];
  active: ActiveFilters;
  onChange: (updated: ActiveFilters) => void;
  resultCount: number;
}

function toggle(active: ActiveFilters, groupId: string, optionId: string, type: 'checkbox' | 'radio' | 'size'): ActiveFilters {
  const current = active[groupId] ?? [];
  if (type === 'radio') {
    return { ...active, [groupId]: current[0] === optionId ? [] : [optionId] };
  }
  const next = current.includes(optionId)
    ? current.filter((id) => id !== optionId)
    : [...current, optionId];
  return { ...active, [groupId]: next };
}

function ActiveChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[12px] font-medium text-blue-700">
      {label}
      <button type="button" onClick={onRemove} className="rounded-full hover:text-blue-900">
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}

export default function SidebarFilters({ groups, active, onChange, resultCount }: Props) {
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groups.map((g) => [g.id, true]))
  );

  const activeCount = Object.values(active).flat().length;

  const clearAll = () => onChange({});

  return (
    <aside className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:w-[260px] lg:shrink-0">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[15px] font-bold text-slate-900">
          <SlidersHorizontal className="h-4 w-4 text-blue-600" />
          Filters
          {activeCount > 0 && (
            <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[11px] font-bold text-white">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={clearAll}
            className="text-[12px] font-semibold text-blue-600 hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Active filter chips */}
      {activeCount > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {groups.flatMap((g) =>
            (active[g.id] ?? []).map((optId) => {
              const opt = g.options.find((o) => o.id === optId);
              return opt ? (
                <ActiveChip
                  key={`${g.id}-${optId}`}
                  label={opt.label}
                  onRemove={() => onChange(toggle(active, g.id, optId, g.type))}
                />
              ) : null;
            })
          )}
        </div>
      )}

      <p className="mt-3 text-[12px] text-slate-500">
        {resultCount} product{resultCount !== 1 ? 's' : ''} found
      </p>

      <div className="mt-4 space-y-1 divide-y divide-slate-100">
        {groups.map((group) => {
          const isOpen = open[group.id] ?? true;
          const selected = active[group.id] ?? [];

          return (
            <div key={group.id} className="pt-3 first:pt-0">
              <button
                type="button"
                onClick={() => setOpen((prev) => ({ ...prev, [group.id]: !isOpen }))}
                className="flex w-full items-center justify-between text-[13px] font-semibold text-slate-800"
              >
                {group.label}
                {isOpen ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className={`mt-3 ${group.type === 'size' ? 'flex flex-wrap gap-2' : 'space-y-2.5'}`}>
                      {group.options.map((opt) => {
                        const checked = selected.includes(opt.id);
                        if (group.type === 'size') {
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => onChange(toggle(active, group.id, opt.id, group.type))}
                              className={`rounded-lg border px-3 py-1.5 text-[12px] font-semibold transition ${
                                checked
                                  ? 'border-blue-600 bg-blue-600 text-white'
                                  : 'border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        }
                        return (
                          <label key={opt.id} className="flex cursor-pointer items-center gap-2.5 text-[13px] text-slate-700">
                            <input
                              type={group.type === 'radio' ? 'radio' : 'checkbox'}
                              name={group.id}
                              checked={checked}
                              onChange={() => onChange(toggle(active, group.id, opt.id, group.type))}
                              className="h-4 w-4 accent-blue-600"
                            />
                            <span className="flex-1">{opt.label}</span>
                            {opt.count !== undefined && (
                              <span className="text-[11px] text-slate-400">{opt.count}</span>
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
        })}
      </div>
    </aside>
  );
}
