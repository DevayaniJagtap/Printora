import Link from 'next/link';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import type { BrowseCatalogProduct } from '@/actions/catalog';
import { shimmerBlurDataURL } from '@/lib/imagePlaceholder';

type ProductGridProps = {
  products: BrowseCatalogProduct[];
  visibleCategories: string[];
};

const IMAGE_SIZES = '(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw';

function colorSummary(product: BrowseCatalogProduct): string | null {
  const colors = product.colors ?? [];
  if (colors.length === 0) return null;
  if (colors.length === 1) return colors[0].name;
  return `${colors[0].name} +${colors.length - 1}`;
}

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
            <Link
              key={product.id}
              href={product.route}
              className="group relative block overflow-hidden rounded-[28px] border border-slate-200/70 bg-white/90 p-5 shadow-[0_18px_60px_rgba(125,166,201,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_70px_rgba(85,140,190,0.18)]"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="absolute right-5 top-5 rounded-full border border-slate-200 bg-white/90 p-2 text-slate-500 shadow-sm transition hover:text-rose-500"
                aria-label={`Save ${product.name}`}
              >
                <Heart className="h-4 w-4" />
              </button>

              <div className="relative h-[220px] w-full overflow-hidden rounded-[24px]">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  sizes={IMAGE_SIZES}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={shimmerBlurDataURL()}
                  className="object-cover object-center transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="mt-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-700">
                    {product.categoryLabel}
                  </span>
                  {product.badge && (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600">
                      {product.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-[20px] font-bold leading-tight text-slate-950">
                  {product.name}
                </h3>
                {product.description && (
                  <p className="mt-2 text-[15px] leading-7 text-slate-600">{product.description}</p>
                )}

                <div className="mt-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Starting at
                    </p>
                    <p className="mt-1 text-[22px] font-black text-slate-950">
                      ₹{product.price.toLocaleString('en-US')}
                    </p>
                  </div>
                  {colorSummary(product) && (
                    <div className="text-right">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                        Color
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">{colorSummary(product)}</p>
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
