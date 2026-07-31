import Link from 'next/link';
import Image from 'next/image';
import { shimmerBlurDataURL } from '@/lib/imagePlaceholder';

export type CarouselProduct = {
  id: string;
  name: string;
  href: string;
  imageUrl: string;
  priceLines: [string, string]; // e.g. ["BUY 100 @ Rs.200", "BUY 1 @ Rs.570"]
};

const IMAGE_SIZES =
  '(max-width: 639px) 50vw, (max-width: 767px) 33vw, (max-width: 1023px) 25vw, (max-width: 1279px) 20vw, 17vw';

/** `eager` marks cards visible without scrolling (first couple of a carousel) for high-priority, non-lazy loading. */
export default function ProductCard({ product, eager = false }: { product: CarouselProduct; eager?: boolean }) {
  return (
    <Link
      href={product.href}
      className="group relative flex w-full flex-col overflow-hidden rounded-[20px] border border-[#D9E2EC] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1.5 hover:border-[#2563EB]/30 hover:shadow-[0_12px_32px_rgba(15,23,42,0.12)]"
    >
      {/* Price badge — light pill, top-left */}
      <span className="absolute left-2.5 top-2.5 z-10 inline-block rounded-full bg-sky-50 px-2.5 py-[3px] text-[10px] font-medium leading-tight text-sky-700 ring-1 ring-sky-100">
        {product.priceLines[0]}
      </span>

      {/* Image */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#F8FAFC]">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes={IMAGE_SIZES}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          placeholder="blur"
          blurDataURL={shimmerBlurDataURL()}
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Name */}
      <div className="border-t border-[#E2E8F0] px-3 py-3">
        <p className="text-[13px] font-semibold leading-snug text-[#0F172A]">{product.name}</p>
      </div>
    </Link>
  );
}
