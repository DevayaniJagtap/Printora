import type { BrowseCatalogProduct } from '@/actions/catalog';
import BrowseProductCard from './BrowseProductCard';

type ProductGridProps = {
  products: BrowseCatalogProduct[];
  visibleCategories: string[];
};

export default function ProductGrid({ products, visibleCategories }: ProductGridProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {visibleCategories.map((category) => (
          <span
            key={category}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
          >
            {category}
          </span>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="rounded-[28px] border border-dashed border-slate-300 bg-white/75 px-8 py-14 text-center shadow-[0_16px_40px_rgba(125,166,201,0.08)]">
          <h3 className="text-2xl font-bold text-slate-900">No products found</h3>
          <p className="mt-3 text-[15px] leading-7 text-slate-600">
            Try changing filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <BrowseProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
