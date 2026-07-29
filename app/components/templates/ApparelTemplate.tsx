'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight, MapPin, Minus, Package, Plus, ShieldCheck,
  Star, Truck,
} from 'lucide-react';

import type { ApparelTemplateData } from './types';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';
import ProductGallery      from '@/app/(customer)/products/custom-polo-tshirt/components/ProductGallery';
import ProductPurchasePanel from '@/app/(customer)/products/custom-polo-tshirt/components/ProductPurchasePanel';
import ProductDetailTabs   from '@/app/(customer)/products/custom-polo-tshirt/components/ProductDetailTabs';
import ProductCarousel     from '@/app/(customer)/products/custom-polo-tshirt/components/ProductCarousel';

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

// ── Fit bar ───────────────────────────────────────────────────

function FitBar({ fit }: { fit: NonNullable<ApparelTemplateData['reviewSummary']['fit']> }) {
  const total = fit.Loose + fit['Just Right'] + fit.Tight;
  if (!total) return null;
  return (
    <div className="mt-5 rounded-2xl border border-blue-100 bg-slate-50 p-4">
      <p className="text-sm font-semibold text-slate-900">Fit feedback</p>
      {(['Loose', 'Just Right', 'Tight'] as const).map((label) => (
        <div key={label} className="mt-3">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>{label}</span><span>{fit[label]}</span>
          </div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-blue-100">
            <div className="h-full rounded-full bg-blue-600" style={{ width: `${(fit[label] / total) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main template ─────────────────────────────────────────────

export default function ApparelTemplate({ data }: { data: ApparelTemplateData }) {
  const [activeReviewFit, setActiveReviewFit] = useState<'All' | 'Loose' | 'Just Right' | 'Tight'>('All');

  const filteredReviews = activeReviewFit === 'All'
    ? data.reviews
    : data.reviews.filter((r) => r.fit === activeReviewFit);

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

        {/* Hero: Gallery + Purchase Panel */}
        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <ProductGallery
            images={data.gallery}
            favouriteItem={{
              id: data.product.sku,
              slug: data.product.sku,
              name: data.product.title,
              imageUrl: data.gallery[0]?.src ?? '',
              priceDisplay: data.product.price,
              category: 'Clothing, Caps & Bags',
              route: data.breadcrumbs[data.breadcrumbs.length - 1]?.href ?? '/products/custom-polo-tshirt',
            } satisfies FavouriteItem}
          />
          <ProductPurchasePanel
            product={data.product as any}
            imageUrl={data.gallery[0]?.src ?? ''}
            category={data.breadcrumbs[data.breadcrumbs.length - 1]?.label ?? 'Clothing, Caps & Bags'}
          />
        </section>

        {/* Sub-banner */}
        {data.subBannerText && (
          <div className="rounded-[2rem] border border-blue-100 bg-white px-6 py-5 text-center text-sm font-medium text-slate-700 shadow-sm">
            {data.subBannerText}
          </div>
        )}

        {/* Detail Tabs */}
        {data.detailTabs && data.detailTabs.length > 0 && (
          <ProductDetailTabs tabs={data.detailTabs as any} />
        )}

        {/* Detailed Info */}
        {data.detailedInfo && data.detailedInfo.length > 0 && (
          <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Product Details</p>
            {data.detailedInfo.map((block) => (
              <div key={block.title} className="mt-5">
                <h2 className="text-2xl font-semibold text-slate-950">{block.title}</h2>
                <p className="mt-4 leading-8 text-slate-600">{block.body}</p>
              </div>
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

        {/* Ordering Steps */}
        {data.orderingSteps && data.orderingSteps.length > 0 && (
          <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">How it works</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Ordering Steps</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {data.orderingSteps.map((step, i) => (
                <li key={step.title} className="rounded-2xl bg-slate-50 p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Delivery Points */}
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

        {/* Country of Origin */}
        {data.countryOfOrigin && (
          <div className="flex items-start gap-4 rounded-[2rem] border border-blue-100 bg-white px-6 py-5 shadow-sm">
            <MapPin className="mt-0.5 h-5 w-5 flex-none text-blue-600" />
            <div>
              <p className="text-sm font-semibold text-slate-900">{data.countryOfOrigin.label}: {data.countryOfOrigin.value}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{data.countryOfOrigin.description}</p>
            </div>
          </div>
        )}

        {/* Related Products */}
        <ProductCarousel title="Related Products" eyebrow="You may also like" items={data.relatedProducts} />

        {/* Frequently Bought Together */}
        <ProductCarousel title="Frequently Bought Together" eyebrow="Complete your order" items={data.frequentlyBoughtTogether} />

        {/* Reviews */}
        <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Customer feedback</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">Reviews</h2>
          <div className="mt-6 flex flex-wrap gap-8">
            <div>
              <div className="flex items-end gap-4">
                <span className="text-5xl font-semibold text-slate-950">{data.reviewSummary.average.toFixed(1)}</span>
                <div className="pb-1">
                  <Stars rating={data.reviewSummary.average} size="md" />
                  <p className="mt-2 text-sm text-slate-600">Based on {data.reviewSummary.total.toLocaleString()} reviews</p>
                </div>
              </div>
              {data.reviewSummary.fit && <FitBar fit={data.reviewSummary.fit} />}
            </div>
            <div className="flex-1 min-w-[220px]">
              <div className="space-y-2">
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
            </div>
          </div>

          {/* Fit filter tabs */}
          {data.reviews.some((r) => r.fit) && (
            <div className="mt-6 flex flex-wrap gap-2">
              {(['All', 'Loose', 'Just Right', 'Tight'] as const).map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActiveReviewFit(label)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${activeReviewFit === label ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-800 hover:bg-blue-100'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {filteredReviews.map((review) => (
              <article key={review.id} className="rounded-[1.75rem] bg-slate-50 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-900">{review.name}</p>
                    <Stars rating={review.rating} />
                  </div>
                  <span className="flex-none text-xs text-slate-400">{review.date}</span>
                </div>
                {review.fit && (
                  <span className="mt-2 inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
                    Fit: {review.fit}
                  </span>
                )}
                <h3 className="mt-3 text-sm font-semibold text-slate-900">{review.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{review.body}</p>
                {review.verified && (
                  <p className="mt-2 text-xs font-medium text-emerald-600">✓ Verified Purchase</p>
                )}
              </article>
            ))}
          </div>
        </section>

        <div className="h-8" />
      </div>
    </main>
  );
}
