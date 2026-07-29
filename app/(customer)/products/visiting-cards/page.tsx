import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';
import {
  breadcrumbs,
  galleryImages,
  product,
  quantityTiers,
  popularTemplates,
  relatedProducts,
  frequentlyBoughtTogether,
  reviewSummary,
  reviews,
  faqs,
} from './visitingCardsData';

import VCGallery        from './components/VCGallery';
import VCConfigurator   from './components/VCConfigurator';
import VCDetailTabs     from './components/VCDetailTabs';
import TemplateCarousel from './components/TemplateCarousel';
import ReviewsSection   from './components/ReviewsSection';
import FAQSection       from './components/FAQSection';

// Reuse polo's ProductCarousel — props are fully compatible
import ProductCarousel  from '../custom-polo-tshirt/components/ProductCarousel';

const photos = {
  promo: '/images/visiting-cards/luxury-visiting-card.jpg',
};

export const metadata = {
  title: 'Standard Visiting Cards – Printora',
  description: 'Order premium visiting cards with full-colour two-sided printing, multiple paper stocks and fast delivery. From ₹200 for 100 cards.',
};

export default function VisitingCardsPage() {
  return (
    <main className="min-h-screen bg-[#F0F4FF]">
      <div className="mx-auto max-w-[1700px] px-4 py-6 sm:px-6 lg:px-8">

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.href} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 flex-none text-slate-400" />}
              {i < breadcrumbs.length - 1 ? (
                <Link href={crumb.href} className="transition hover:text-blue-700">{crumb.label}</Link>
              ) : (
                <span className="font-semibold text-slate-950">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {/* ── Hero: Gallery + Configurator ── */}
        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <VCGallery
            images={galleryImages}
            favouriteItem={{
              id: product.sku,
              slug: 'visiting-cards',
              name: product.title,
              imageUrl: galleryImages[0]?.src ?? '',
              priceDisplay: `From ₹${quantityTiers[0].basePrice}`,
              category: 'Stationery & Printing',
              route: '/products/visiting-cards',
            } satisfies FavouriteItem}
          />
          <VCConfigurator
            product={product}
            imageUrl={galleryImages[0]?.src ?? ''}
            category="Visiting Cards"
          />
        </section>

        {/* ── Product Information Tabs ── */}
        <div className="mt-6">
          <VCDetailTabs />
        </div>

        {/* ── Template Carousel ── */}
        <div className="mt-6">
          <TemplateCarousel templates={popularTemplates} />
        </div>

        {/* ── Product Information (2-col) ── */}
        <section className="mt-6 rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-center">
            {/* Left: text */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Why Printora</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Visiting Cards That Make Every First Impression Count
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Your visiting card is often the first physical touchpoint someone has with your brand. That is why every Printora visiting card is produced on carefully sourced paper stocks, printed with precision offset colour, and finished with a digital proof review before any production run begins.
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {[
                  { heading: '5 Paper Stocks', body: 'From standard 350 GSM glossy to ultra-premium 450 GSM — pick the weight that matches your brand.' },
                  { heading: 'Precision Colour',body: 'Full-colour printing on both sides ensures your brand colours reproduce faithfully at 300 DPI or higher.' },
                  { heading: 'Rounded Corners',  body: 'A 3 mm corner radius option adds a modern, premium touch at no significant extra cost.' },
                  { heading: 'Bulk Savings',      body: 'Per-card pricing drops from ₹2.00 at 100 units to ₹1.10 at 5000 — the more you order, the more you save.' },
                ].map(({ heading, body }) => (
                  <div key={heading} className="rounded-2xl border border-blue-100 bg-slate-50 p-5">
                    <h3 className="text-sm font-semibold text-slate-950">{heading}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: promo image */}
            <div className="relative hidden aspect-square overflow-hidden rounded-[1.75rem] lg:block">
              <Image src={photos.promo} alt="Printora premium visiting cards on a clean desk" fill sizes="420px"
                className="object-cover" />
              <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/10" />
            </div>
          </div>
        </section>

        {/* ── Related Products ── */}
        <div className="mt-6">
          <ProductCarousel
            title="Related Products"
            eyebrow="You may also like"
            items={relatedProducts}
          />
        </div>

        {/* ── Frequently Bought Together ── */}
        <div className="mt-6">
          <ProductCarousel
            title="Frequently Bought Together"
            eyebrow="Complete your order"
            items={frequentlyBoughtTogether}
          />
        </div>

        {/* ── Reviews ── */}
        <div className="mt-6">
          <ReviewsSection
            average={reviewSummary.average}
            total={reviewSummary.total}
            distribution={reviewSummary.distribution}
            reviews={reviews}
          />
        </div>

        {/* ── FAQ ── */}
        <div className="mt-6">
          <FAQSection faqs={faqs} />
        </div>

        {/* Bottom spacing */}
        <div className="h-16" />
      </div>
    </main>
  );
}
