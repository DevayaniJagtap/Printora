'use client';

import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import type { BrowseCatalogProduct } from '@/actions/catalog';
import { useBrowseFilters, PRICE_RANGE_OPTIONS, RATING_OPTIONS } from '@/hooks/useBrowseFilters';
import ActiveFilters from '@/app/components/ActiveFilters';
import BrowseControls from '@/app/components/BrowseControls';
import FiltersModal from '@/app/components/FiltersModal';
import ProductGrid from '@/app/components/ProductGrid';

type BrowsePageClientProps = {
  browseProducts: BrowseCatalogProduct[];
  initialCategory?: string;
  initialSearchTerm?: string;
};

/** The full, filterable catalog listing — reached via "View more" from a homepage category preview (with that category pre-applied) or browsed directly. Shares its search/filter state and popup filter panel with the homepage via useBrowseFilters, so both surfaces behave identically. */
export default function BrowsePageClient({ browseProducts, initialCategory, initialSearchTerm }: BrowsePageClientProps) {
  const {
    searchTerm,
    setSearchTerm,
    isFiltersOpen,
    setIsFiltersOpen,
    appliedFilters,
    setAppliedFilters,
    categoryOptions,
    colorOptions,
    sizeOptions,
    materialOptions,
    brandOptions,
    filteredProducts,
    visibleCategories,
    activeFilterCount,
    activeChips,
    clearAllFilters,
    removeChip,
  } = useBrowseFilters(browseProducts, {
    initialFilters: initialCategory ? { categories: [initialCategory] } : undefined,
    initialSearchTerm,
  });

  return (
    <div className="w-full bg-[#F1F5F9] font-sans text-[#0F172A] antialiased">
      <div className="mx-auto max-w-[1700px] space-y-6 px-4 py-8 sm:px-6 lg:px-6">
        <div className="rounded-[32px] border border-[#D9E2EC] bg-white p-8 shadow-[0_2px_8px_rgba(15,23,42,0.04)] md:p-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#475569] transition hover:text-[#2563EB]"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to home
          </Link>

          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                Printora catalog
              </p>
              <h1 className="mt-1.5 text-[26px] font-semibold tracking-tight text-[#0F172A] sm:text-[30px]">
                {initialCategory || 'Browse products'}
              </h1>
              <p className="mt-2 max-w-xl text-[14px] leading-6 text-[#475569]">
                Search by name, combine filters, and browse the full catalog.
              </p>
            </div>
            <div className="flex-none rounded-lg border border-[#D9E2EC] bg-[#F8FAFC] px-4 py-2.5 text-[13px] font-medium text-[#475569]">
              {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'} shown
            </div>
          </div>

          <div className="mt-6">
            <BrowseControls
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onOpenFilters={() => setIsFiltersOpen(true)}
              activeFilterCount={activeFilterCount}
            />
          </div>

          <div className="mt-6 space-y-6">
            <ActiveFilters chips={activeChips} onRemove={removeChip} onClear={clearAllFilters} />
            <ProductGrid products={filteredProducts} visibleCategories={visibleCategories} />
          </div>
        </div>
      </div>

      <FiltersModal
        isOpen={isFiltersOpen}
        onClose={() => setIsFiltersOpen(false)}
        onApply={setAppliedFilters}
        appliedFilters={appliedFilters}
        categoryOptions={categoryOptions}
        priceRangeOptions={PRICE_RANGE_OPTIONS}
        ratingOptions={RATING_OPTIONS}
        colorOptions={colorOptions}
        sizeOptions={sizeOptions}
        materialOptions={materialOptions}
        brandOptions={brandOptions}
      />
    </div>
  );
}
