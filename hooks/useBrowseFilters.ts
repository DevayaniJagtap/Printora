'use client';

import { useMemo, useState } from 'react';
import type { BrowseCatalogProduct } from '@/actions/catalog';
import { HEADER_CATEGORY_NAMES } from '@/lib/headerCategoryGroups';
import { emptyFilterState, type FilterState } from '@/app/components/FiltersModal';
import type { ActiveFilterChip } from '@/app/components/ActiveFilters';

export const PRICE_RANGE_OPTIONS = ['Under ₹500', '₹500–₹1000', 'Above ₹1000'];
export const RATING_OPTIONS = ['4★ & up', '3★ & up', '2★ & up'];

const matchesPriceRange = (price: number, selectedRanges: string[]) => {
  if (selectedRanges.length === 0) return true;

  return selectedRanges.some((range) => {
    if (range === 'Under ₹500') return price < 500;
    if (range === '₹500–₹1000') return price >= 500 && price <= 1000;
    return price > 1000;
  });
};

const matchesRating = (rating: number, selectedBuckets: string[]) => {
  if (selectedBuckets.length === 0) return true;
  return selectedBuckets.some((bucket) => rating >= parseInt(bucket, 10));
};

const matchesAttribute = (value: string | string[] | undefined, selected: string[]) => {
  if (selected.length === 0) return true;
  if (!value) return false;
  const values = Array.isArray(value) ? value : [value];
  return values.some((item) => selected.includes(item));
};

/** Unique, sorted values for a given attribute key across the catalog — filter options come from real data, never a fixed list. */
const collectAttributeOptions = (products: BrowseCatalogProduct[], key: string): string[] => {
  const values = new Set<string>();
  for (const product of products) {
    const raw = product.attributes[key];
    if (!raw) continue;
    for (const value of Array.isArray(raw) ? raw : [raw]) values.add(value);
  }
  return Array.from(values).sort((a, b) => a.localeCompare(b));
};

export type UseBrowseFiltersOptions = {
  initialFilters?: Partial<FilterState>;
  initialSearchTerm?: string;
};

/**
 * Search + multi-dimension filter state shared between the homepage's
 * per-category preview grids and the dedicated /browse listing page, so both
 * surfaces stay behaviorally identical without duplicating the logic.
 */
export function useBrowseFilters(browseProducts: BrowseCatalogProduct[], options: UseBrowseFiltersOptions = {}) {
  const [searchTerm, setSearchTerm] = useState(options.initialSearchTerm ?? '');
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(() => ({
    ...emptyFilterState,
    ...options.initialFilters,
  }));

  // Filter chips only ever show header categories that actually have at
  // least one real product behind them, in the same order as the header nav.
  const categoryOptions = useMemo(
    () => HEADER_CATEGORY_NAMES.filter((name) => browseProducts.some((p) => p.headerCategory === name)),
    [browseProducts],
  );

  // Color chips are derived from each product's real swatches (only ~40% of
  // products have any) — no fixed/fake color list.
  const colorOptions = useMemo(() => {
    const byName = new Map<string, string>();
    for (const product of browseProducts) {
      for (const color of product.colors ?? []) {
        if (!byName.has(color.name)) byName.set(color.name, color.value);
      }
    }
    return Array.from(byName.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [browseProducts]);

  // Size/Material/Brand option lists are pulled straight from each product's
  // real `attributes` — categories that don't use a given attribute simply
  // contribute nothing, so the list only ever shows values that exist.
  const sizeOptions = useMemo(() => collectAttributeOptions(browseProducts, 'size'), [browseProducts]);
  const materialOptions = useMemo(() => collectAttributeOptions(browseProducts, 'material'), [browseProducts]);
  const brandOptions = useMemo(() => collectAttributeOptions(browseProducts, 'brand'), [browseProducts]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return browseProducts.filter((product) => {
      const matchesSearch =
        normalizedSearch.length === 0 || product.name.toLowerCase().includes(normalizedSearch);
      const matchesCategory =
        appliedFilters.categories.length === 0 || appliedFilters.categories.includes(product.headerCategory);
      const matchesColor =
        appliedFilters.colors.length === 0 ||
        (product.colors ?? []).some((color) => appliedFilters.colors.includes(color.name));
      const matchesPrice = matchesPriceRange(product.price, appliedFilters.priceRanges);
      const matchesRatingFilter = matchesRating(product.rating, appliedFilters.ratings);
      const matchesSize = matchesAttribute(product.attributes.size, appliedFilters.sizes);
      const matchesMaterial = matchesAttribute(product.attributes.material, appliedFilters.materials);
      const matchesBrand = matchesAttribute(product.attributes.brand, appliedFilters.brands);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesColor &&
        matchesPrice &&
        matchesRatingFilter &&
        matchesSize &&
        matchesMaterial &&
        matchesBrand
      );
    });
  }, [browseProducts, searchTerm, appliedFilters]);

  const visibleCategories = useMemo(
    () => categoryOptions.filter((name) => filteredProducts.some((product) => product.headerCategory === name)),
    [categoryOptions, filteredProducts],
  );

  const activeFilterCount = useMemo(
    () => Object.values(appliedFilters).reduce((total, values) => total + values.length, 0),
    [appliedFilters],
  );

  const activeChips = useMemo(() => {
    const chips: ActiveFilterChip[] = [];
    if (searchTerm.trim()) chips.push({ key: 'search', label: `Search: ${searchTerm.trim()}` });

    (Object.entries(appliedFilters) as Array<[keyof FilterState, string[]]>).forEach(([dimension, values]) => {
      values.forEach((value) => chips.push({ key: `${dimension}:${value}`, label: value }));
    });

    return chips;
  }, [searchTerm, appliedFilters]);

  const clearAllFilters = () => {
    setSearchTerm('');
    setAppliedFilters(emptyFilterState);
  };

  const removeChip = (key: string) => {
    if (key === 'search') {
      setSearchTerm('');
      return;
    }

    const [dimension, ...rest] = key.split(':');
    const value = rest.join(':');
    setAppliedFilters((current) => ({
      ...current,
      [dimension]: current[dimension as keyof FilterState].filter((item) => item !== value),
    }));
  };

  return {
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
  };
}
