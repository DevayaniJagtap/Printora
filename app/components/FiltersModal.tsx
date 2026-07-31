'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';
import ColorFilter, { type ColorOption } from './ColorFilter';
import CheckboxFilterGroup from './CheckboxFilterGroup';

export type FilterState = {
  categories: string[];
  priceRanges: string[];
  ratings: string[];
  colors: string[];
  sizes: string[];
  materials: string[];
  brands: string[];
};

export const emptyFilterState: FilterState = {
  categories: [],
  priceRanges: [],
  ratings: [],
  colors: [],
  sizes: [],
  materials: [],
  brands: [],
};

const toggleValue = (items: string[], value: string) =>
  items.includes(value) ? items.filter((item) => item !== value) : [...items, value];

type FiltersModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: FilterState) => void;
  appliedFilters: FilterState;
  categoryOptions: string[];
  priceRangeOptions: string[];
  ratingOptions: string[];
  colorOptions: ColorOption[];
  sizeOptions: string[];
  materialOptions: string[];
  brandOptions: string[];
};

export default function FiltersModal({
  isOpen,
  onClose,
  onApply,
  appliedFilters,
  categoryOptions,
  priceRangeOptions,
  ratingOptions,
  colorOptions,
  sizeOptions,
  materialOptions,
  brandOptions,
}: FiltersModalProps) {
  const [draft, setDraft] = useState<FilterState>(appliedFilters);

  // Re-seed the draft from whatever is currently applied every time the drawer opens,
  // so re-opening it always reflects reality rather than a stale in-progress edit.
  useEffect(() => {
    if (isOpen) setDraft(appliedFilters);
  }, [isOpen, appliedFilters]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  const update = <K extends keyof FilterState>(key: K, value: string) => {
    setDraft((current) => ({ ...current, [key]: toggleValue(current[key], value) }));
  };

  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  const handleReset = () => setDraft(emptyFilterState);

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? '' : 'pointer-events-none'}`} aria-hidden={!isOpen}>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-slate-900/40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Product filters"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col bg-[#F8FAFC] shadow-[-16px_0_40px_rgba(15,23,42,0.18)] transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-none items-center justify-between border-b border-slate-200 bg-white px-6 py-5">
          <h2 className="text-lg font-bold text-slate-950">Filters</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          <CategoryFilter
            options={categoryOptions}
            selected={draft.categories}
            onToggle={(value) => update('categories', value)}
          />
          <PriceFilter
            options={priceRangeOptions}
            selected={draft.priceRanges}
            onToggle={(value) => update('priceRanges', value)}
          />
          <CheckboxFilterGroup
            title="Rating"
            options={ratingOptions}
            selected={draft.ratings}
            onToggle={(value) => update('ratings', value)}
          />
          <ColorFilter
            options={colorOptions}
            selected={draft.colors}
            onToggle={(value) => update('colors', value)}
          />
          <CheckboxFilterGroup
            title="Size"
            options={sizeOptions}
            selected={draft.sizes}
            onToggle={(value) => update('sizes', value)}
          />
          <CheckboxFilterGroup
            title="Material"
            options={materialOptions}
            selected={draft.materials}
            onToggle={(value) => update('materials', value)}
          />
          <CheckboxFilterGroup
            title="Brand"
            options={brandOptions}
            selected={draft.brands}
            onToggle={(value) => update('brands', value)}
          />
        </div>

        <div className="flex flex-none items-center gap-3 border-t border-slate-200 bg-white px-6 py-5">
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 rounded-lg border border-slate-200 bg-white px-5 py-3 text-[14px] font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            Reset Filters
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="flex-1 rounded-lg bg-[#2563EB] px-5 py-3 text-[14px] font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
