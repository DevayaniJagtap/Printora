import { Globe2, Package, Route, ShieldCheck } from 'lucide-react';
import ProductBreadcrumbs from './components/ProductBreadcrumbs';
import ProductGallery from './components/ProductGallery';
import ProductPurchasePanel from './components/ProductPurchasePanel';
import ProductDetailTabs from './components/ProductDetailTabs';
import ProductCarousel from './components/ProductCarousel';
import ReviewsSection from './components/ReviewsSection';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';
import {
  benefits,
  breadcrumbs,
  countryOfOrigin,
  deliveryPoints,
  detailTabs,
  detailedInfo,
  frequentlyBoughtTogether,
  galleryImages,
  orderingSteps,
  product,
  relatedProducts,
  reviews,
  reviewSummary,
} from './customPoloData';

export default function CustomPoloProductPage() {
  return (
    <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1700px] space-y-8">
        <ProductBreadcrumbs items={breadcrumbs} />

        <section className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
          <div className="space-y-5">
            <ProductGallery
              images={galleryImages}
              favouriteItem={{
                id: product.sku,
                slug: 'custom-polo-tshirt',
                name: product.title,
                imageUrl: galleryImages[0]?.src ?? '',
                priceDisplay: product.price,
                category: 'Clothing, Caps & Bags',
                route: '/products/custom-polo-tshirt',
              } satisfies FavouriteItem}
            />
            <div className="rounded-[2rem] border border-blue-100 bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-5 text-white shadow-[0_20px_50px_rgba(37,99,235,0.16)]">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-100">Printora product detail</p>
              <p className="mt-2 text-base leading-7 text-blue-50 sm:text-lg">{product.subtitle}</p>
            </div>
          </div>

          <ProductPurchasePanel
            product={product}
            imageUrl={galleryImages[0]?.src ?? ''}
            category="Clothing, Caps & Bags"
          />
        </section>

        <ProductDetailTabs tabs={detailTabs} />

        <section className="grid gap-6 lg:grid-cols-2">
          {detailedInfo.map((block) => (
            <article key={block.title} className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Detailed product information</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">{block.title}</h2>
              <p className="mt-4 text-sm leading-8 text-slate-600">{block.body}</p>
            </article>
          ))}
        </section>

        <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Why teams choose Printora</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">Benefits</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {benefits.map((benefit) => (
              <article key={benefit.title} className="rounded-[1.75rem] bg-slate-50 p-5">
                <h3 className="text-lg font-semibold text-slate-950">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{benefit.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">How to order</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">Ordering guide</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-4">
            {orderingSteps.map((step, index) => (
              <article key={step.title} className="rounded-[1.75rem] border border-blue-100 bg-gradient-to-b from-white to-blue-50 p-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-950">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Shipping support</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">Delivery information</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {deliveryPoints.map((point, index) => {
              const icons = [Package, ShieldCheck, Route];
              const Icon = icons[index] ?? Package;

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

        <section className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">{countryOfOrigin.label}</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">{countryOfOrigin.value}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{countryOfOrigin.description}</p>
            </div>
            <div className="inline-flex items-center gap-3 rounded-[1.5rem] bg-blue-50 px-5 py-4 text-blue-800">
              <Globe2 className="h-5 w-5" />
              <span className="text-sm font-semibold">Customized and fulfilled for the India market</span>
            </div>
          </div>
        </section>

        <ProductCarousel
          title="Related products"
          eyebrow="Explore more apparel"
          items={relatedProducts}
        />

        <ProductCarousel
          title="Frequently bought together"
          eyebrow="Complete the order"
          items={frequentlyBoughtTogether}
        />

        <ReviewsSection
          average={reviewSummary.average}
          total={reviewSummary.total}
          distribution={reviewSummary.distribution}
          fit={reviewSummary.fit}
          reviews={reviews}
        />
      </div>
    </main>
  );
}
