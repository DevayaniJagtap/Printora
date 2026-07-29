import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Globe2, Package, Route, ShieldCheck } from 'lucide-react';

import ELBGallery           from './components/ELBGallery';
import ELBCustomization      from './components/ELBCustomization';
import ELBDetailsTabs        from './components/ELBDetailsTabs';
import ELBPopularTemplates   from './components/ELBPopularTemplates';
import ELBRelatedProducts    from './components/ELBRelatedProducts';
import ELBFBT                from './components/ELBFBT';
import ELBReviews            from './components/ELBReviews';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';

import {
  breadcrumbs,
  galleryImages,
  product,
  productConfig,
  productInfoTitle,
  productInfoBullets,
  orderingSteps,
  benefits,
  deliveryGuidelines,
  reviewSummary,
  reviews,
  pageData,
} from './embroideredLaptopBagData';

/* ── SEO ─────────────────────────────────────────────── */
// ✅ MOQ, setup fee, and delivery days are read from productConfig
// — changing those values in the data file updates the meta tag automatically.

export const metadata: Metadata = {
  title: 'Custom Embroidered Laptop Bags | Printora',
  description:
    `Premium embroidered laptop bags with company logo branding. MOQ ${productConfig.quantityOptions[0]} units, ${productConfig.setupFee.toLowerCase()}, pan-India delivery in ${productConfig.standardProductionDays} business days. Ideal for corporate gifting and employee welcome kits.`,
  openGraph: {
    title: 'Custom Embroidered Laptop Bags | Printora',
    description:
      'Professional embroidered laptop bags for corporate gifting, employee welcome kits and brand campaigns. Custom embroidery branding, padded laptop sleeve, bulk pricing. Fast turnaround.',
  },
};

/* ── Structured data (JSON-LD) ───────────────────────── */
// ✅ All values derived from productConfig / reviewSummary —
//    never hardcoded in the schema.

const jsonLd = {
  '@context':  'https://schema.org',
  '@type':     'Product',
  // ✅ name and description from productConfig — no hardcoded product words
  name:        `Custom ${productConfig.name}`,
  description: `Premium custom ${productConfig.brandingMethod.toLowerCase()} ${productConfig.name.toLowerCase()} with professional branding, ${productConfig.compartments.toLowerCase()} and durable construction. Ideal for corporate gifting, employee welcome kits and brand campaigns.`,
  sku:         productConfig.sku,
  brand:       { '@type': 'Brand', name: 'Printora' },
  offers: {
    '@type':       'AggregateOffer',
    priceCurrency: 'INR',
    // ✅ Numeric price values from productConfig
    lowPrice:      String(productConfig.basePriceValue),
    highPrice:     String(productConfig.maxPriceValue),
    // ✅ MOQ as the minimum offer count
    offerCount:    String(productConfig.quantityOptions[0]),
  },
  aggregateRating: {
    '@type':       'AggregateRating',
    // ✅ Rating and count from reviewSummary — single source of truth
    ratingValue:   String(reviewSummary.average),
    reviewCount:   String(reviewSummary.total),
  },
};

/* ── Delivery points ─────────────────────────────────── */
// ✅ Production time strings from productConfig

// ✅ All product-specific terms use productConfig.brandingMethod — no hardcoded "embroidery"
const deliveryPoints = [
  {
    title:       `Standard ${productConfig.standardProductionDays}-day production`,
    description: `Orders move from ${productConfig.brandingMethod.toLowerCase()} mockup approval to dispatch within ${productConfig.standardProductionDays} business days.`,
  },
  {
    title:       `Free ${productConfig.brandingMethod.toLowerCase()} mockup`,
    description: `A digital ${productConfig.brandingMethod.toLowerCase()} mockup is generated within 24 hours of artwork submission. Production starts only after your approval.`,
  },
  {
    title:       'Express production available',
    description: `${productConfig.expressProductionDays}-day express production available at a surcharge for urgent gifting deadlines and event timelines.`,
  },
];

/* ── Page ─────────────────────────────────────────────── */

export default function EmbroideredLaptopBagsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1700px] space-y-8">

          {/* ── Breadcrumbs ── */}
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
              {breadcrumbs.map((item, i) => (
                <li key={item.href} className="flex items-center gap-2">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 flex-none text-slate-300" />}
                  {i === breadcrumbs.length - 1 ? (
                    <span className="font-medium text-slate-800">{item.label}</span>
                  ) : (
                    <Link href={item.href} className="transition hover:text-blue-600">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* ── Hero: Gallery + Customisation ── */}
          <section className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="space-y-5">
              <ELBGallery
                images={galleryImages}
                favouriteItem={{
                  id: productConfig.sku,
                  slug: 'embroidered-laptop-bags',
                  name: product.title,
                  imageUrl: galleryImages[0]?.src ?? '',
                  priceDisplay: product.price,
                  category: 'Clothing, Caps & Bags',
                  route: '/products/embroidered-laptop-bags',
                } satisfies FavouriteItem}
              />
              {/* Sub-banner — all values from productConfig */}
              <div className="rounded-[2rem] border border-blue-100 bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-5 text-white shadow-[0_20px_50px_rgba(37,99,235,0.16)]">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-100">
                  Printora corporate range
                </p>
                <p className="mt-2 text-base leading-7 text-blue-50 sm:text-lg">
                  {productConfig.material}. Professional {productConfig.brandingMethod.toLowerCase()} branding.{' '}
                  {productConfig.laptopCompatibility} padded sleeve.{' '}
                  MOQ from {productConfig.quantityOptions[0]} units. {productConfig.setupFee}.
                </p>
              </div>
            </div>

            <ELBCustomization
              product={product}
              imageUrl={galleryImages[0]?.src ?? ''}
              category="Clothing, Caps & Bags"
            />
          </section>

          {/* ── Tabbed detail section ── */}
          <ELBDetailsTabs />

          {/* ── Popular Templates ── */}
          <ELBPopularTemplates />

          {/* ── Product Info ── */}
          <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
              Product information
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {productInfoTitle}
            </h2>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {productInfoBullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700"
                >
                  <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-blue-600" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-5 text-base leading-8 text-slate-600">
              {pageData.description.paragraphs.slice(0, 2).map((para: string) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>
          </section>

          {/* ── Additional Description ── */}
          <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
              Corporate branding guide
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {pageData.description.heading}
            </h2>
            <div className="mt-8 space-y-5 text-base leading-8 text-slate-600">
              {pageData.description.paragraphs.map((para: string) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>
          </section>

          {/* ── Benefits ── */}
          <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
              Why choose Printora bags
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Benefits</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {benefits.map((b) => (
                <article key={b.title} className="rounded-[1.75rem] bg-slate-50 p-5">
                  <h3 className="text-lg font-semibold text-slate-950">{b.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{b.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* ── Ordering guide ── */}
          <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
              How to order
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Ordering guide</h2>
            <div className="mt-6 grid gap-4 lg:grid-cols-4">
              {orderingSteps.map((step, i) => (
                <article
                  key={step.title}
                  className="rounded-[1.75rem] border border-blue-100 bg-gradient-to-b from-white to-blue-50 p-5"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-sm font-semibold text-white">
                    {i + 1}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-950">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* ── Delivery information ── */}
          <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
              Shipping support
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Delivery information</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {deliveryPoints.map((point, i) => {
                const icons = [Package, ShieldCheck, Route];
                const Icon  = icons[i] ?? Package;
                return (
                  <article key={point.title} className="rounded-[1.75rem] bg-slate-50 p-5">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-slate-950">{point.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{point.description}</p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ── Delivery guidelines ── */}
          <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
              Delivery details
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Dispatch &amp; delivery guidelines</h2>
            <ul className="mt-6 space-y-3">
              {deliveryGuidelines.map((guideline) => (
                <li
                  key={guideline.slice(0, 30)}
                  className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700"
                >
                  <span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-blue-600" />
                  {guideline}
                </li>
              ))}
            </ul>
          </section>

          {/* ── Country of origin ── */}
          <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
                  Country of origin
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-950">India</h2>
                {/* ✅ Country of origin body from productConfig — admin-editable */}
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                  {productConfig.countryOfOriginDescription}
                </p>
              </div>
              <div className="inline-flex items-center gap-3 rounded-[1.5rem] bg-blue-50 px-5 py-4 text-blue-800">
                <Globe2 className="h-5 w-5" />
                <span className="text-sm font-semibold">Customised &amp; fulfilled in India</span>
              </div>
            </div>
          </section>

          {/* ── Related Products ── */}
          <ELBRelatedProducts />

          {/* ── Frequently Bought Together ── */}
          <ELBFBT />

          {/* ── Reviews ── */}
          <ELBReviews
            average={reviewSummary.average}
            total={reviewSummary.total}
            distribution={reviewSummary.distribution}
            reviews={reviews}
          />

        </div>
      </main>
    </>
  );
}
