'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronDown, ChevronRight, Minus, Plus, ShieldCheck, Star, Truck,
} from 'lucide-react';

import type { PromoTemplateData } from './types';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';
import ProductGallery  from '@/app/(customer)/products/custom-polo-tshirt/components/ProductGallery';
import ProductCarousel from '@/app/(customer)/products/custom-polo-tshirt/components/ProductCarousel';
import { useCart } from '@/components/cart/CartContext';
import { useCartEdit } from '@/components/cart/useCartEdit';
import { parsePriceString } from '@/lib/cart';
import { submitCartItem } from '@/lib/addToCartFlow';

// ── Stars helper ──────────────────────────────────────────────

function Stars({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const cls = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <div className="flex items-center gap-0.5 text-amber-400">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${cls} ${i <= Math.round(rating) ? 'fill-current' : 'text-slate-200'}`} />
      ))}
    </div>
  );
}

// ── Purchase panel ────────────────────────────────────────────

function PromoPurchasePanel({ data }: { data: PromoTemplateData }) {
  const { product, gallery, breadcrumbs } = data;
  const router = useRouter();
  const { addItem, updateItem } = useCart();
  const { cartId, editingItem } = useCartEdit();

  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name ?? '');
  const [selectedQty,   setSelectedQty]   = useState(product.quantities?.[0] ?? 1);

  useEffect(() => {
    if (!editingItem) return;
    const c = editingItem.customization;
    const colorMatch = product.colors?.find((col) => col.name === c.color || col.label === c.color);
    if (colorMatch) setSelectedColor(colorMatch.name);
    if (editingItem.quantity) setSelectedQty(editingItem.quantity);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingItem]);

  const colorMeta = product.colors?.find((c) => c.name === selectedColor);

  async function handleAddToCart() {
    const result = await submitCartItem({
      cartId: cartId ?? undefined,
      productId: product.sku,
      slug: product.sku,
      category: breadcrumbs[breadcrumbs.length - 1]?.label ?? 'Gifts & Promo',
      productName: product.title,
      price: parsePriceString(product.price),
      quantity: selectedQty,
      image: gallery[0]?.src ?? '',
      route: window.location.pathname,
      customization: {
        ...(colorMeta && { color: colorMeta.label }),
      },
      deliveryOption: 'Standard Delivery',
      addItem,
      updateItem,
    });

    if (result.ok) {
      router.push('/cart');
      return;
    }
    if (result.error) window.alert(result.error);
  }

  return (
    <div className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-[0_20px_60px_rgba(37,99,235,0.12)] sm:p-8">
      {/* Badges */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
          Printora originals
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          SKU {product.sku}
        </span>
      </div>

      {/* Title */}
      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{product.title}</h1>

      {/* Rating */}
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
        <div className="flex items-center gap-1.5">
          <Stars rating={product.rating} />
          <span className="font-semibold text-slate-900">{product.rating.toFixed(1)}</span>
          <span>({product.reviewCount.toLocaleString()}+ reviews)</span>
        </div>
      </div>

      {/* Description */}
      <p className="mt-5 text-base leading-8 text-slate-600">{product.description}</p>

      {/* Delivery */}
      <div className="mt-6 rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-5">
        <p className="font-semibold text-slate-900">{product.deliveryTitle}</p>
        <p className="mt-1 text-sm leading-6 text-slate-600">{product.deliveryBody}</p>
      </div>

      {/* Price */}
      <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white">
        <p className="text-sm uppercase tracking-[0.22em] text-blue-200">Price</p>
        <p className="mt-2 text-3xl font-semibold">{product.price}</p>
        {product.priceCaption && (
          <p className="mt-1 text-sm text-slate-300">{product.priceCaption}</p>
        )}
        <p className="mt-1 text-sm text-slate-300">{selectedQty} units selected</p>
      </div>

      {/* Selectors */}
      <div className="mt-8 space-y-5">
        {product.colors && product.colors.length > 0 && (
          <div>
            <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Colour: <span className="normal-case text-slate-800">{colorMeta?.label ?? selectedColor}</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.label}
                  onClick={() => setSelectedColor(c.name)}
                  className={`relative h-8 w-8 rounded-full transition focus:outline-none ${selectedColor === c.name ? 'ring-2 ring-blue-600 ring-offset-2' : 'ring-1 ring-slate-200 hover:ring-blue-300'}`}
                  style={{ backgroundColor: c.value }}
                />
              ))}
            </div>
          </div>
        )}

        {product.quantities && product.quantities.length > 0 && (
          <div>
            <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Quantity</label>
            <div className="relative">
              <select
                value={selectedQty}
                onChange={(e) => setSelectedQty(Number(e.target.value))}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-semibold text-slate-800 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {product.quantities.map((q) => (
                  <option key={q} value={q}>{q} units</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full rounded-2xl bg-blue-600 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
        >
          {cartId ? 'Update Cart' : 'Add to Cart'}
        </button>
        <button
          type="button"
          className="w-full rounded-2xl border border-blue-200 bg-white py-3.5 text-sm font-semibold text-blue-800 transition hover:border-blue-400 hover:bg-blue-50"
        >
          Request a Quote
        </button>
      </div>

      {/* Hero highlights */}
      <div className="mt-8 grid gap-3">
        {product.heroHighlights.map((hl) => (
          <div key={hl} className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
            <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-blue-600" />
            <span>{hl}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── FAQ accordion ─────────────────────────────────────────────

function FAQSection({ faqs }: { faqs: PromoTemplateData['faqs'] }) {
  const [open, setOpen] = useState<number | null>(null);
  if (!faqs?.length) return null;
  return (
    <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Support</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
        Frequently Asked Questions
      </h2>
      <div className="mt-8 divide-y divide-blue-50">
        {faqs.map((faq, i) => (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-start justify-between gap-4 py-4 text-left"
            >
              <span className={`text-[15px] font-medium leading-snug transition-colors ${open === i ? 'text-blue-600' : 'text-slate-800'}`}>
                {faq.q}
              </span>
              {open === i
                ? <Minus className="mt-0.5 h-4 w-4 flex-none text-blue-600" />
                : <Plus  className="mt-0.5 h-4 w-4 flex-none text-slate-400" />}
            </button>
            {open === i && (
              <p className="pb-4 text-sm leading-7 text-slate-600">{faq.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Main template ─────────────────────────────────────────────

export default function PromoTemplate({ data }: { data: PromoTemplateData }) {
  return (
    <main className="min-h-screen bg-[#F0F4FF]">
      <div className="mx-auto max-w-[1700px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
          {data.breadcrumbs.map((crumb, i) => (
            <span key={crumb.href} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 flex-none text-slate-400" />}
              {i < data.breadcrumbs.length - 1 ? (
                <Link href={crumb.href} className="transition hover:text-blue-700">{crumb.label}</Link>
              ) : (
                <span className="font-semibold text-slate-950">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {/* Hero */}
        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <ProductGallery
            images={data.gallery}
            favouriteItem={{
              id: data.product.sku,
              slug: data.product.sku,
              name: data.product.title,
              imageUrl: data.gallery[0]?.src ?? '',
              priceDisplay: data.product.price,
              category: 'Gifts & Albums',
              route: data.breadcrumbs[data.breadcrumbs.length - 1]?.href ?? '/',
            } satisfies FavouriteItem}
          />
          <PromoPurchasePanel data={data} />
        </section>

        {/* Sub-banner */}
        {data.subBannerText && (
          <div className="rounded-[2rem] border border-blue-100 bg-white px-6 py-5 text-center text-sm font-medium text-slate-700 shadow-sm">
            {data.subBannerText}
          </div>
        )}

        {/* Product Info */}
        {(data.productInfoTitle || data.productInfoBullets?.length) && (
          <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            {data.productInfoTitle && (
              <>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Product Details</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-950">{data.productInfoTitle}</h2>
              </>
            )}
            {data.productInfoBullets && data.productInfoBullets.length > 0 && (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {data.productInfoBullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                    <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-blue-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {data.productInfoParagraphs?.map((p) => (
              <p key={p.slice(0, 30)} className="mt-4 text-sm leading-7 text-slate-600">{p}</p>
            ))}
          </section>
        )}

        {/* Benefits */}
        {data.benefits && data.benefits.length > 0 && (
          <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Why choose us</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Product Benefits</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.benefits.map((b) => (
                <div key={b.title} className="rounded-2xl bg-slate-50 p-5">
                  <ShieldCheck className="h-6 w-6 text-blue-600" />
                  <h3 className="mt-3 font-semibold text-slate-900">{b.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{b.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Delivery */}
        {data.deliveryPoints && data.deliveryPoints.length > 0 && (
          <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Shipping</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Delivery Information</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.deliveryPoints.map((dp) => (
                <div key={dp.title} className="flex gap-4 rounded-2xl bg-slate-50 p-5">
                  <Truck className="mt-0.5 h-5 w-5 flex-none text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-slate-900">{dp.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{dp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}


        {/* Related Products */}
        <ProductCarousel title="Related Products" eyebrow="You may also like" items={data.relatedProducts} />

        {/* Frequently Bought Together */}
        <ProductCarousel title="Frequently Bought Together" eyebrow="Complete your order" items={data.frequentlyBoughtTogether} />

        {/* Reviews */}
        <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Customer feedback</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">Reviews</h2>
          <div className="mt-6 flex items-end gap-4">
            <span className="text-5xl font-semibold text-slate-950">{data.reviewSummary.average.toFixed(1)}</span>
            <div className="pb-1">
              <Stars rating={data.reviewSummary.average} size="md" />
              <p className="mt-2 text-sm text-slate-600">Based on {data.reviewSummary.total.toLocaleString()} reviews</p>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {data.reviewSummary.distribution.map((item) => (
              <div key={item.rating} className="grid grid-cols-[56px_1fr_48px] items-center gap-3 text-sm text-slate-600">
                <span>{item.rating} star</span>
                <div className="h-2 overflow-hidden rounded-full bg-blue-100">
                  <div className="h-full rounded-full bg-blue-600" style={{ width: `${(item.count / data.reviewSummary.total) * 100}%` }} />
                </div>
                <span className="text-right">{item.count}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {data.reviews.map((review) => (
              <article key={review.id} className="rounded-[1.75rem] bg-slate-50 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-900">{review.name}</p>
                    <Stars rating={review.rating} />
                  </div>
                  <span className="flex-none text-xs text-slate-400">{review.date}</span>
                </div>
                <h3 className="mt-3 text-sm font-semibold text-slate-900">{review.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{review.body}</p>
                {review.verified && (
                  <p className="mt-2 text-xs font-medium text-emerald-600">✓ Verified Purchase</p>
                )}
              </article>
            ))}
          </div>
        </section>

        <FAQSection faqs={data.faqs} />

        <div className="h-8" />
      </div>
    </main>
  );
}
