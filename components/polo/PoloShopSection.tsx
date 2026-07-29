'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import CategoryTabs from './CategoryTabs';
import SidebarFilters from './SidebarFilters';
import ProductCard from './ProductCard';
import type { ActiveFilters, FilterGroup, PoloCategory, PoloProduct } from '@/types/polo';

interface Props {
  products: PoloProduct[];
  categories: PoloCategory[];
  filterGroups: FilterGroup[];
}

const fabricKeywords: Record<string, string> = {
  'cotton-pique':   'Pique',
  'polyester':      'Polyester',
  'supima-cotton':  'Supima',
  'pima-cotton':    'Pima',
  'oxford-weave':   'Oxford',
  'organic-cotton': 'Organic',
};

const printKeywords: Record<string, string> = {
  'embroidery':      'Embroidery',
  'screen-printing': 'Screen Printing',
  'heat-transfer':   'Heat Transfer',
  'dtf-printing':    'DTF Printing',
};

const fitKeywords: Record<string, string> = {
  'regular-fit':  'Regular Fit',
  'slim-fit':     'Slim Fit',
  'athletic-fit': 'Athletic Fit',
  'relaxed-fit':  'Relaxed Fit',
};

const brandKeywords: Record<string, string> = {
  'printora-originals': 'Printora Originals',
  'printora-active':    'Printora Active',
  'printora-premium':   'Printora Premium',
  'printora-corporate': 'Printora Corporate',
  'printora-heritage':  'Printora Heritage',
  'printora-eco':       'Printora Eco',
};

function applyFilters(products: PoloProduct[], active: ActiveFilters): PoloProduct[] {
  return products.filter((p) => {
    const price = active['priceRange']?.[0];
    if (price === 'under-500'  && p.price >= 500)  return false;
    if (price === '500-800'    && (p.price < 500  || p.price > 800))  return false;
    if (price === '800-1200'   && (p.price < 800  || p.price > 1200)) return false;
    if (price === 'above-1200' && p.price <= 1200) return false;

    const fabrics = active['fabric'] ?? [];
    if (fabrics.length > 0 && !fabrics.some((f) => p.fabric.includes(fabricKeywords[f] ?? ''))) return false;

    const fits = active['fit'] ?? [];
    if (fits.length > 0 && !fits.some((f) => p.fit === fitKeywords[f])) return false;

    const sizes = active['sizes'] ?? [];
    if (sizes.length > 0 && !sizes.some((s) => p.sizes.includes(s.toUpperCase()))) return false;

    const prints = active['printingMethod'] ?? [];
    if (prints.length > 0 && !prints.some((pm) => p.printingMethods.includes(printKeywords[pm] ?? ''))) return false;

    const brands = active['brand'] ?? [];
    if (brands.length > 0 && !brands.some((b) => p.brand === brandKeywords[b])) return false;

    return true;
  });
}

export default function PoloShopSection({ products, categories, filterGroups }: Props) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({});
  const [search, setSearch] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = products;
    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }
    list = applyFilters(list, activeFilters);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q)
      );
    }
    return list;
  }, [products, activeCategory, activeFilters, search]);

  return (
    <section id="polo-catalog" className="bg-[#F8FAFC] pb-24 pt-12">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">Our Collection</p>
          <h2 className="mt-1 text-[32px] font-extrabold tracking-[-0.02em] text-slate-950 sm:text-[38px]">
            Browse Polo T-Shirts
          </h2>
        </div>

        {/* Category tabs + search row */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CategoryTabs
            categories={categories}
            active={activeCategory}
            onChange={(id) => { setActiveCategory(id); setActiveFilters({}); }}
          />
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search polos…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              suppressHydrationWarning
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-[14px] text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile filter toggle */}
        <button
          type="button"
          onClick={() => setMobileSidebarOpen((v) => !v)}
          className="mb-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[13px] font-semibold text-slate-700 shadow-sm lg:hidden"
        >
          Filters {Object.values(activeFilters).flat().length > 0 && `(${Object.values(activeFilters).flat().length})`}
        </button>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          {/* Sidebar — desktop always visible, mobile conditional */}
          <div className={`${mobileSidebarOpen ? 'block' : 'hidden'} lg:block`}>
            <SidebarFilters
              groups={filterGroups}
              active={activeFilters}
              onChange={setActiveFilters}
              resultCount={filtered.length}
            />
          </div>

          {/* Product grid */}
          <div className="min-w-0 flex-1">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 py-20 text-center">
                <p className="text-[16px] font-semibold text-slate-500">No products match your filters.</p>
                <button
                  type="button"
                  onClick={() => { setActiveFilters({}); setSearch(''); setActiveCategory('all'); }}
                  className="mt-4 rounded-xl bg-blue-600 px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-blue-700"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
