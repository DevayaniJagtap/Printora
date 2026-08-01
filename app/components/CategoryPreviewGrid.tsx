import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BrowseCatalogProduct } from '@/actions/catalog';
import BrowseProductCard from './BrowseProductCard';

const FEATURED_COUNT = 4;

type CategoryPreviewGridProps = {
  categoryName: string;
  products: BrowseCatalogProduct[];
};

/** One header-category's homepage preview: its first 4 products in a responsive grid, plus a "View More" link to the full, filterable /browse listing for just this category — keeps the homepage from ever rendering all 600+ catalog products at once. */
export default function CategoryPreviewGrid({ categoryName, products }: CategoryPreviewGridProps) {
  if (products.length === 0) return null;

  const featured = products.slice(0, FEATURED_COUNT);
  const viewMoreHref = `/browse?category=${encodeURIComponent(categoryName)}`;

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h3 className="text-[19px] font-semibold tracking-tight text-[#0F172A]">{categoryName}</h3>
        <Link
          href={viewMoreHref}
          className="inline-flex flex-none items-center gap-1.5 rounded-full border border-[#D9E2EC] bg-[#F8FAFC] px-4 py-2 text-[13px] font-medium text-[#475569] transition hover:border-[#2563EB] hover:text-[#2563EB]"
        >
          View more ({products.length})
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid gap-5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {featured.map((product) => (
          <BrowseProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
