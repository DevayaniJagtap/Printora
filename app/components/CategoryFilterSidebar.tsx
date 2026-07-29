'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import type { FilterGroup } from '@/app/types/filterTypes';

type Props = {
  filterGroups: FilterGroup[];
  activeFilters: Record<string, string[]>;
  onToggle: (groupId: string, value: string) => void;
  onClear: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  totalProducts: number;
  filteredCount: number;
};

export default function CategoryFilterSidebar({
  filterGroups,
  activeFilters,
  onToggle,
  onClear,
  searchQuery,
  onSearchChange,
  totalProducts,
  filteredCount,
}: Props) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const totalActive = Object.values(activeFilters).flat().length;

  const toggleGroup = (id: string) =>
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <aside className="space-y-3 lg:sticky lg:top-6">
      {/* Header */}
      <div className="rounded-[20px] border border-[#D9E2EC] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
              Filters
            </p>
            <p className="mt-0.5 text-[13px] font-medium text-[#0F172A]">
              {filteredCount} of {totalProducts} products
            </p>
          </div>
          {totalActive > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="flex items-center gap-1 rounded-full border border-[#D9E2EC] bg-[#F8FAFC] px-2.5 py-1 text-[12px] font-medium text-[#475569] transition hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              <X className="h-3 w-3" />
              Clear ({totalActive})
            </button>
          )}
        </div>

        {/* Search */}
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products…"
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pl-9 pr-3 text-[13px] text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:bg-white"
            suppressHydrationWarning
          />
        </div>
      </div>

      {/* Filter groups */}
      {filterGroups.map((group) => {
        const selected = activeFilters[group.id] ?? [];
        const isCollapsed = collapsed[group.id] ?? false;

        return (
          <div
            key={group.id}
            className="overflow-hidden rounded-[20px] border border-[#D9E2EC] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]"
          >
            <button
              type="button"
              onClick={() => toggleGroup(group.id)}
              className="flex w-full items-center justify-between px-5 py-3.5 text-left"
            >
              <span className="text-[13px] font-semibold text-[#0F172A]">
                {group.label}
                {selected.length > 0 && (
                  <span className="ml-2 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#2563EB] text-[10px] font-bold text-white">
                    {selected.length}
                  </span>
                )}
              </span>
              <svg
                className={`h-4 w-4 flex-none text-[#94A3B8] transition-transform ${isCollapsed ? '' : 'rotate-180'}`}
                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
              >
                <polyline points="18 15 12 9 6 15" />
              </svg>
            </button>

            {!isCollapsed && (
              <div className="space-y-1 px-5 pb-4">
                {group.options.map((opt) => {
                  const checked = selected.includes(opt.value);
                  return (
                    <label
                      key={opt.value}
                      className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1 transition hover:bg-[#F8FAFC]"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggle(group.id, opt.value)}
                        className="h-4 w-4 cursor-pointer rounded border-[#D9E2EC] accent-[#2563EB]"
                      />
                      <span className="text-[13px] text-[#374151]">{opt.label}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </aside>
  );
}
