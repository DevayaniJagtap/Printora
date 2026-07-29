import Link from 'next/link';
import type { FlatCatalogProduct } from '@/actions/catalog';

/**
 * Purely presentational — the caller (a Server Component parent) is
 * responsible for fetching and randomly selecting `products`. Kept this
 * way so the random-selection logic stays reusable (lib/shuffle.ts) and
 * isn't tied to this one section.
 */
export default function ExploreByCategorySection({ products }: { products: FlatCatalogProduct[] }) {
  return (
    <div className="grid gap-5 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
      {products.map((product) => (
        <Link
          key={product.id}
          href={product.route}
          className="group flex flex-col overflow-hidden rounded-[20px] border border-[#D9E2EC] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-[0_8px_24px_rgba(37,99,235,0.1)]"
        >
          <div className="relative h-[190px] w-full overflow-hidden bg-[#F8FAFC]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </div>
          <div className="border-t border-[#E2E8F0] px-4 py-4">
            <h3 className="text-[14px] font-semibold leading-snug text-[#0F172A]">
              {product.name}
            </h3>
          </div>
        </Link>
      ))}
    </div>
  );
}
