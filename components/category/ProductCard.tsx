'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import type { CategoryProduct } from '@/types/category-page';

const BADGE_STYLES: Record<string, string> = {
  'Best Seller': 'bg-amber-100 text-amber-800',
  'New':         'bg-emerald-100 text-emerald-800',
  'Limited':     'bg-violet-100 text-violet-800',
  'Sale':        'bg-rose-100 text-rose-800',
  'Premium':     'bg-blue-100 text-blue-800',
  'Top Rated':   'bg-indigo-100 text-indigo-800',
  'Customisable':'bg-teal-100 text-teal-800',
};

function discountPct(price: number, orig: number) {
  return Math.round(((orig - price) / orig) * 100);
}

interface Props {
  product: CategoryProduct;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const badgeClass = product.badge ? (BADGE_STYLES[product.badge] ?? 'bg-slate-100 text-slate-700') : '';

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(37,99,235,0.14)]"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-slate-100">
        <img
          src={product.imageUrl}
          alt={product.imageAlt ?? product.name}
          className="h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.badge && (
          <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[12px] font-bold ${badgeClass}`}>
            {product.badge}
          </span>
        )}
        {product.originalPrice && (
          <span className="absolute right-3 top-3 rounded-full bg-rose-500 px-2.5 py-1 text-[12px] font-bold text-white">
            −{discountPct(product.price, product.originalPrice)}%
          </span>
        )}

        {/* Color swatches on hover */}
        {product.colors && product.colors.length > 0 && (
          <div className="absolute bottom-3 left-3 flex gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {product.colors.slice(0, 5).map((c) => (
              <span
                key={c.id}
                title={c.name}
                style={{ backgroundColor: c.value }}
                className="h-4 w-4 rounded-full border border-white shadow-sm"
              />
            ))}
            {product.colors.length > 5 && (
              <span className="flex h-4 items-center rounded-full bg-white/90 px-1.5 text-[10px] font-bold text-slate-600 shadow-sm">
                +{product.colors.length - 5}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 text-[17px] font-semibold leading-snug text-slate-900">{product.name}</h3>
        {product.subtitle && (
          <p className="line-clamp-1 text-[14px] text-slate-500">{product.subtitle}</p>
        )}

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {[1,2,3,4,5].map((i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${i <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}`}
              />
            ))}
          </div>
          <span className="text-[13px] font-semibold text-slate-700">{product.rating}</span>
          <span className="text-[13px] text-slate-400">({product.reviewCount.toLocaleString()})</span>
        </div>

        {/* Price */}
        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="text-[18px] font-bold text-slate-950">
            {product.currency === 'INR' ? '₹' : product.currency}{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-[14px] text-slate-400 line-through">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <Link
          href={`/customize/${product.slug ?? product.id}`}
          className="mt-2 block w-full rounded-xl bg-[#2563EB] py-3 text-center text-[15px] font-semibold text-white transition hover:bg-blue-700 active:scale-95"
        >
          Customize Now
        </Link>
      </div>
    </motion.article>
  );
}
