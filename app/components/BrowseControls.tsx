'use client';

import { Search, SlidersHorizontal } from 'lucide-react';

type BrowseControlsProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onOpenFilters: () => void;
  activeFilterCount: number;
  searchPlaceholder?: string;
};

/** Shared sticky search + Filters-button bar — used on the homepage's category previews and the /browse listing page, so both open the exact same popup filter panel instead of a permanent sidebar or a long row of filter chips. */
export default function BrowseControls({
  searchTerm,
  onSearchChange,
  onOpenFilters,
  activeFilterCount,
  searchPlaceholder = 'Search by product name',
}: BrowseControlsProps) {
  return (
    <div className="sticky top-4 z-10 flex flex-col gap-3 rounded-2xl border border-[#D9E2EC] bg-white/95 p-3 shadow-[0_8px_24px_rgba(15,23,42,0.06)] backdrop-blur sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchPlaceholder}
          className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-[14px] text-slate-700 outline-none transition focus:border-sky-400 focus:bg-white"
          suppressHydrationWarning
        />
      </div>
      <button
        type="button"
        onClick={onOpenFilters}
        className="inline-flex h-11 flex-none items-center justify-center gap-2 rounded-xl border border-[#D9E2EC] bg-[#F8FAFC] px-5 text-[14px] font-semibold text-[#0F172A] transition hover:border-[#2563EB] hover:text-[#2563EB]"
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filters
        {activeFilterCount > 0 && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2563EB] px-1.5 text-[11px] font-bold text-white">
            {activeFilterCount}
          </span>
        )}
      </button>
    </div>
  );
}
