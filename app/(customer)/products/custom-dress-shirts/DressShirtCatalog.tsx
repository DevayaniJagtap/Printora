'use client';

import { useState, useMemo } from 'react';
import CategoryFilterSidebar from '@/app/components/CategoryFilterSidebar';
import GridProductCard from '@/app/components/GridProductCard';
import type { DressShirtProduct } from '@/app/data/products/customDressShirts';
import type { FilterGroup } from '@/app/types/filterTypes';
import { SlidersHorizontal, X } from 'lucide-react';

type Props = {
  products: DressShirtProduct[];
  filterGroups: FilterGroup[];
};

function matchesPrice(price: number, values: string[]): boolean {
  if (values.length === 0) return true;
  return values.some((v) => {
    if (v === 'under-800')  return price < 800;
    if (v === '800-1000')   return price >= 800  && price <= 1000;
    if (v === '1000-1500')  return price > 1000  && price <= 1500;
    if (v === 'above-1500') return price > 1500;
    return false;
  });
}

export default function DressShirtCatalog({ products, filterGroups }: Props) {
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const toggleFilter = (groupId: string, value: string) => {
    setActiveFilters((prev) => {
      const current = prev[groupId] ?? [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return updated.length === 0
        ? Object.fromEntries(Object.entries(prev).filter(([k]) => k !== groupId))
        : { ...prev, [groupId]: updated };
    });
  };

  const clearFilters = () => {
    setActiveFilters({});
    setSearchQuery('');
  };

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (
        searchQuery.trim() &&
        !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      const priceVals = activeFilters['priceRange'] ?? [];
      if (!matchesPrice(p.price, priceVals)) return false;

      const colorVals = activeFilters['color'] ?? [];
      if (
        colorVals.length > 0 &&
        !colorVals.some((cv) =>
          p.colors.some((c) => c.name.toLowerCase() === cv.toLowerCase())
        )
      ) return false;

      const sizeVals = activeFilters['size'] ?? [];
      if (sizeVals.length > 0 && !sizeVals.some((sv) => p.sizes.includes(sv)))
        return false;

      const brandVals = activeFilters['brand'] ?? [];
      if (brandVals.length > 0 && !brandVals.includes(p.brand)) return false;

      const materialVals = activeFilters['material'] ?? [];
      if (materialVals.length > 0 && !materialVals.includes(p.material)) return false;

      const fitVals = activeFilters['fitType'] ?? [];
      if (fitVals.length > 0 && !fitVals.includes(p.fitType)) return false;

      return true;
    });
  }, [products, activeFilters, searchQuery]);

  const activeChips = Object.entries(activeFilters).flatMap(([groupId, vals]) =>
    vals.map((v) => ({ groupId, value: v }))
  );

  return (
    <div>
      {/* Section header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold text-[#0F172A]">All Dress Shirts</h2>
          <p className="mt-0.5 text-[13px] text-[#64748B]">
            {filtered.length} of {products.length} products
          </p>
        </div>
        {/* Mobile filter toggle */}
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          className="flex items-center gap-2 rounded-xl border border-[#D9E2EC] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#0F172A] shadow-sm transition hover:border-[#2563EB] hover:text-[#2563EB] lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {activeChips.length > 0 && (
            <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB] text-[10px] font-bold text-white">
              {activeChips.length}
            </span>
          )}
        </button>
      </div>

      {/* Active filter chips */}
      {activeChips.length > 0 && (
        <div className="mb-5 flex flex-wrap gap-2">
          {activeChips.map(({ groupId, value }) => (
            <button
              key={`${groupId}-${value}`}
              type="button"
              onClick={() => toggleFilter(groupId, value)}
              className="flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1.5 text-[12px] font-medium text-[#2563EB] ring-1 ring-[#BFDBFE] transition hover:bg-[#DBEAFE]"
            >
              {value}
              <X className="h-3 w-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-full px-3 py-1.5 text-[12px] font-medium text-[#94A3B8] transition hover:text-[#475569]"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="flex gap-6">
        {/* Desktop sidebar */}
        <div className="hidden w-[260px] flex-none lg:block">
          <CategoryFilterSidebar
            filterGroups={filterGroups}
            activeFilters={activeFilters}
            onToggle={toggleFilter}
            onClear={clearFilters}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            totalProducts={products.length}
            filteredCount={filtered.length}
          />
        </div>

        {/* Product grid */}
        <div className="min-w-0 flex-1">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-[24px] border border-[#E2E8F0] bg-white py-20 text-center">
              <p className="text-[16px] font-semibold text-[#0F172A]">No products match your filters</p>
              <p className="text-[13px] text-[#64748B]">Try adjusting or clearing your filters.</p>
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {filtered.map((product) => (
                <GridProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-[28px] bg-[#F1F5F9] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[15px] font-bold text-[#0F172A]">Filters</p>
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition hover:border-[#2563EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <CategoryFilterSidebar
              filterGroups={filterGroups}
              activeFilters={activeFilters}
              onToggle={toggleFilter}
              onClear={clearFilters}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              totalProducts={products.length}
              filteredCount={filtered.length}
            />
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="mt-4 w-full rounded-xl bg-[#2563EB] py-3 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Show {filtered.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
