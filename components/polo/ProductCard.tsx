'use client';

import { motion } from 'framer-motion';
import { Star, ShoppingCart } from 'lucide-react';
import type { PoloProduct } from '@/types/polo';

const BADGE_STYLES: Record<string, string> = {
  'Best Seller': 'bg-amber-400 text-amber-950',
  'New':         'bg-emerald-500 text-white',
  'Limited':     'bg-violet-600 text-white',
  'Sale':        'bg-rose-500 text-white',
};

interface Props {
  product: PoloProduct;
  index: number;
}

export default function ProductCard({ product, index }: Props) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(37,99,235,0.12)]"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-slate-50">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.badge && (
          <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] ${BADGE_STYLES[product.badge]}`}>
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-rose-50 px-2 py-1 text-[11px] font-bold text-rose-600">
            {discount}% off
          </span>
        )}
        {/* Color swatches overlay */}
        <div className="absolute bottom-3 left-3 flex gap-1.5 opacity-0 transition-opacity group-hover:opacity-100">
          {product.colors.slice(0, 5).map((c) => (
            <span
              key={c.hex}
              title={c.name}
              className="h-5 w-5 rounded-full border-2 border-white shadow-md"
              style={{ backgroundColor: c.hex }}
            />
          ))}
          {product.colors.length > 5 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-slate-600 text-[9px] font-bold text-white shadow-md">
              +{product.colors.length - 5}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">{product.fabric}</p>
        <h3 className="text-[15px] font-bold leading-snug text-slate-900">{product.name}</h3>
        <p className="mt-0.5 text-[12px] text-slate-500">{product.subtitle}</p>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex text-amber-400">
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'fill-none stroke-current opacity-30'}`}
              />
            ))}
          </div>
          <span className="text-[12px] font-medium text-slate-600">{product.rating}</span>
          <span className="text-[12px] text-slate-400">({product.reviewCount.toLocaleString('en-IN')})</span>
        </div>

        {/* Printing methods */}
        <div className="mt-2.5 flex flex-wrap gap-1">
          {product.printingMethods.slice(0, 2).map((m) => (
            <span key={m} className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
              {m}
            </span>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="mt-auto flex items-center justify-between pt-3">
          <div>
            <span className="text-[20px] font-extrabold text-slate-950">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice > product.price && (
              <span className="ml-1.5 text-[13px] text-slate-400 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Customize
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
