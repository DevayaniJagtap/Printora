'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, Star } from 'lucide-react';
import type { DressShirtProduct } from '@/app/data/products/customDressShirts';

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i < full || (i === full && hasHalf);
        return (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${filled ? 'fill-amber-400 text-amber-400' : 'fill-none text-slate-300'}`}
            strokeWidth={1.5}
          />
        );
      })}
    </div>
  );
}

export default function GridProductCard({ product }: { product: DressShirtProduct }) {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <Link
      href={product.href}
      className="group relative flex flex-col overflow-hidden rounded-[20px] border border-[#D9E2EC] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-[0_12px_32px_rgba(37,99,235,0.10)]"
    >

      {/* Badge */}
      {product.badge && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#EFF6FF] px-2.5 py-[3px] text-[10px] font-semibold uppercase tracking-wide text-[#2563EB] ring-1 ring-[#BFDBFE]">
          {product.badge}
        </span>
      )}

      {/* Wishlist */}
      <button
        type="button"
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setWishlisted((v) => !v);
        }}
        className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-white/90 shadow-sm transition hover:border-rose-300 hover:shadow"
      >
        <Heart
          className={`h-4 w-4 transition ${wishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`}
          strokeWidth={1.5}
        />
      </button>

      {/* Image */}
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F8FAFC]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">

        {/* Rating */}
        <div className="flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-[11px] text-[#475569]">
            {product.rating.toFixed(1)} ({product.reviewCount.toLocaleString('en-US')})
          </span>
        </div>

        {/* Name */}
        <h3 className="mt-2 text-[14px] font-semibold leading-snug text-[#0F172A] line-clamp-2">
          {product.name}
        </h3>

        {/* Colour swatches */}
        <div className="mt-2.5 flex items-center gap-1.5">
          {product.colors.slice(0, 5).map((color) => (
            <span
              key={color.name}
              title={color.name}
              className="h-4 w-4 rounded-full border border-[#E2E8F0] shadow-sm"
              style={{ backgroundColor: color.hex }}
            />
          ))}
          {product.colors.length > 5 && (
            <span className="text-[10px] text-[#94A3B8]">+{product.colors.length - 5}</span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="mt-auto pt-4">
          <div className="flex items-end gap-2">
            <span className="text-[18px] font-bold text-[#0F172A]">
              ₹{product.price.toLocaleString('en-US')}
            </span>
            {product.originalPrice && (
              <span className="mb-0.5 text-[13px] text-[#94A3B8] line-through">
                ₹{product.originalPrice.toLocaleString('en-US')}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[11px] text-[#64748B]">
            Starting at · Min. qty {product.minOrderQty}
          </p>

          <span className="mt-3 flex w-full items-center justify-center rounded-lg bg-[#EFF6FF] px-4 py-2.5 text-[13px] font-semibold text-[#2563EB] transition group-hover:bg-[#2563EB] group-hover:text-white">
            View Details
          </span>
        </div>
      </div>
    </Link>
  );
}
