import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';
import ColorFilter from './ColorFilter';
import DeliveryFilter from './DeliveryFilter';
import type {
  DeliveryType,
  PriceRange,
  ProductCategory,
  ProductColor,
} from '../(customer)/dashboard/productsData';

type FiltersSidebarProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  categoryOptions: ProductCategory[];
  priceRangeOptions: PriceRange[];
  colorOptions: ProductColor[];
  deliveryOptions: DeliveryType[];
  selectedCategories: ProductCategory[];
  selectedPriceRanges: PriceRange[];
  selectedColors: ProductColor[];
  selectedDeliveryTypes: DeliveryType[];
  onToggleCategory: (value: ProductCategory) => void;
  onTogglePriceRange: (value: PriceRange) => void;
  onToggleColor: (value: ProductColor) => void;
  onToggleDelivery: (value: DeliveryType) => void;
  onClearAll: () => void;
};

export default function FiltersSidebar({
  searchTerm,
  onSearchChange,
  categoryOptions,
  priceRangeOptions,
  colorOptions,
  deliveryOptions,
  selectedCategories,
  selectedPriceRanges,
  selectedColors,
  selectedDeliveryTypes,
  onToggleCategory,
  onTogglePriceRange,
  onToggleColor,
  onToggleDelivery,
  onClearAll,
}: FiltersSidebarProps) {
  return (
    <aside className="space-y-4 rounded-[30px] border border-white/80 bg-[linear-gradient(145deg,#ffffff,#f3f9ff)] p-5 shadow-[0_18px_55px_rgba(109,160,201,0.13)] lg:sticky lg:top-6">
      <div className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Filters</p>
            <h3 className="mt-2 text-xl font-bold text-slate-950">Refine products</h3>
          </div>
          <button
            type="button"
            onClick={onClearAll}
            className="text-sm font-semibold text-sky-700 transition hover:text-sky-900"
          >
            Clear All
          </button>
        </div>

        <div className="mt-5">
          <label htmlFor="product-search" className="text-sm font-semibold text-slate-700">
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by product name"
            className="mt-3 h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-[15px] text-slate-700 outline-none transition focus:border-sky-400 focus:bg-white"
            suppressHydrationWarning
          />
        </div>
      </div>

      <CategoryFilter options={categoryOptions} selected={selectedCategories} onToggle={onToggleCategory} />
      <PriceFilter options={priceRangeOptions} selected={selectedPriceRanges} onToggle={onTogglePriceRange} />
      <ColorFilter options={colorOptions} selected={selectedColors} onToggle={onToggleColor} />
      <DeliveryFilter options={deliveryOptions} selected={selectedDeliveryTypes} onToggle={onToggleDelivery} />
    </aside>
  );
}
