'use client';

import { useCallback, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { CategoryProduct, FilterDefinition, ActiveFilters } from '@/types/category-page';
import DynamicFilters from './DynamicFilters';
import ProductCard from './ProductCard';

const PRICE_RANGES: Record<string, [number, number]> = {
  'under-300':   [0,    300],
  'under-500':   [0,    500],
  'under-800':   [0,    800],
  '300-600':     [300,  600],
  '500-800':     [500,  800],
  '800-1000':    [800,  1000],
  '800-1200':    [800,  1200],
  '1000-1500':   [1000, 1500],
  'above-600':   [600,  Infinity],
  'above-1200':  [1200, Infinity],
  'above-1500':  [1500, Infinity],
};

function attributeMatches(val: string | string[], selected: string[]): boolean {
  if (!selected.length) return true;
  if (Array.isArray(val)) return selected.some((s) => val.includes(s));
  return selected.includes(val);
}

function applyFilters(products: CategoryProduct[], active: ActiveFilters): CategoryProduct[] {
  return products.filter((p) => {
    for (const [key, selected] of Object.entries(active)) {
      if (!selected.length) continue;

      if (key === 'priceRange') {
        const range = PRICE_RANGES[selected[0]];
        if (!range) continue;
        if (p.price < range[0] || p.price > range[1]) return false;
        continue;
      }

      const val = p.attributes[key];
      if (val === undefined) return false;
      if (!attributeMatches(val, selected)) return false;
    }
    return true;
  });
}

interface Props {
  filters: FilterDefinition[];
  products: CategoryProduct[];
  categorySlug: string;
}

export default function CatalogSection({ filters, products, categorySlug }: Props) {
  const [active, setActive] = useState<ActiveFilters>({});
  const [search, setSearch] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggle = useCallback((key: string, value: string) => {
    setActive((prev) => {
      const group = filters.find((f) => f.key === key);
      const isRadio = group?.type === 'radio';
      const current = prev[key] ?? [];
      if (isRadio) {
        return { ...prev, [key]: current.includes(value) ? [] : [value] };
      }
      return {
        ...prev,
        [key]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value],
      };
    });
  }, [filters]);

  const clearAll = useCallback(() => setActive({}), []);

  const filtered = useMemo(() => {
    let results = applyFilters(products, active);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.subtitle ?? '').toLowerCase().includes(q)
      );
    }
    return results;
  }, [products, active, search]);

  return (
    <section id="category-catalog" className="mx-auto max-w-[1700px] px-4 py-12 sm:px-6 lg:px-8">
      {/* Top bar */}
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[200px] max-w-[420px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products…"
            suppressHydrationWarning
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((o) => !o)}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[14px] font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </button>
        <span className="ml-auto text-[13px] text-slate-500">
          {filtered.length} product{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="flex gap-8">
        {/* Sidebar — desktop */}
        <div className="hidden w-[240px] shrink-0 lg:block">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <DynamicFilters
              groups={filters}
              active={active}
              resultCount={filtered.length}
              onToggle={toggle}
              onClear={clearAll}
            />
          </div>
        </div>

        {/* Mobile filters overlay */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="absolute inset-0 bg-slate-950/40" onClick={() => setMobileFiltersOpen(false)} />
            <aside className="relative ml-auto h-full w-[300px] overflow-y-auto bg-white p-6 shadow-2xl">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[16px] font-bold text-slate-900">Filters</span>
                <button type="button" onClick={() => setMobileFiltersOpen(false)}>
                  <X className="h-5 w-5 text-slate-500" />
                </button>
              </div>
              <DynamicFilters
                groups={filters}
                active={active}
                resultCount={filtered.length}
                onToggle={toggle}
                onClear={clearAll}
              />
            </aside>
          </div>
        )}

        {/* Product grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white py-20 text-center">
              <p className="text-[16px] font-semibold text-slate-700">No products match your filters</p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-4 rounded-xl bg-blue-600 px-5 py-2 text-[13px] font-semibold text-white transition hover:bg-blue-700"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
