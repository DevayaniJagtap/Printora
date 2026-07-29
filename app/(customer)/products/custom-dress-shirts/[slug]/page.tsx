import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, Star, Truck, ShieldCheck, Package } from 'lucide-react';
import GridProductCard from '@/app/components/GridProductCard';
import FavouriteButton from '@/components/favourites/FavouriteButton';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';
import QuickAddToCartButton from '@/components/cart/QuickAddToCartButton';
import {
  dressShirtProducts,
} from '@/app/data/products/customDressShirts';

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return dressShirtProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = dressShirtProducts.find((p) => p.slug === slug);
  if (!product) return { title: 'Product Not Found — Printora' };
  return {
    title: `${product.name} — Custom Dress Shirts | Printora`,
    description: product.shortDescription,
  };
}

const card = 'rounded-[32px] border border-[#D9E2EC] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]';
const cardPad = 'p-8 md:p-10';
const wrap = 'mx-auto w-[94%] max-w-[1700px]';

function StarRow({ rating, count }: { rating: number; count: number }) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < full || (i === full && hasHalf)
                ? 'fill-amber-400 text-amber-400'
                : 'fill-none text-slate-300'
            }`}
            strokeWidth={1.5}
          />
        ))}
      </div>
      <span className="text-[13px] text-[#475569]">
        {rating.toFixed(1)} ({count.toLocaleString('en-US')} reviews)
      </span>
    </div>
  );
}

export default async function DressShirtDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = dressShirtProducts.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = dressShirtProducts
    .filter((p) => p.id !== product.id && p.fitType === product.fitType)
    .slice(0, 4);

  const fallbackRelated = related.length < 4
    ? [
        ...related,
        ...dressShirtProducts
          .filter((p) => p.id !== product.id && !related.includes(p))
          .slice(0, 4 - related.length),
      ]
    : related;

  return (
    <div className="min-h-screen bg-[#F1F5F9]">
      <div className={`${wrap} space-y-6 py-6`}>

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-[#64748B]">
          <Link href="/" className="transition hover:text-[#2563EB]">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 flex-none text-[#CBD5E1]" />
          <Link href="/category/clothing-bags" className="transition hover:text-[#2563EB]">
            Clothing &amp; Bags
          </Link>
          <ChevronRight className="h-3.5 w-3.5 flex-none text-[#CBD5E1]" />
          <Link href="/products/custom-dress-shirts" className="transition hover:text-[#2563EB]">
            Custom Dress Shirts
          </Link>
          <ChevronRight className="h-3.5 w-3.5 flex-none text-[#CBD5E1]" />
          <span className="truncate font-medium text-[#0F172A]">{product.name}</span>
        </nav>

        {/* Main product section */}
        <section className={`${card} ${cardPad}`}>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

            {/* Image */}
            <div className="relative overflow-hidden rounded-[24px] bg-[#F8FAFC]">
              {product.badge && (
                <span className="absolute left-4 top-4 z-10 rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#2563EB] ring-1 ring-[#BFDBFE]">
                  {product.badge}
                </span>
              )}
              <FavouriteButton
                product={{
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  imageUrl: product.imageUrl,
                  priceDisplay: `₹${product.price.toLocaleString('en-US')}`,
                  category: 'Clothing, Caps & Bags',
                  route: `/products/custom-dress-shirts/${product.slug}`,
                } satisfies FavouriteItem}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition hover:scale-105"
                iconClassName="h-4.5 w-4.5"
                inactiveIconClassName="text-slate-500"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.imageUrl}
                alt={product.name}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col gap-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                  {product.brand}
                </p>
                <h1 className="mt-1.5 text-[28px] font-extrabold leading-tight text-[#0F172A]">
                  {product.name}
                </h1>
                <div className="mt-3">
                  <StarRow rating={product.rating} count={product.reviewCount} />
                </div>
                <p className="mt-3 text-[14px] leading-7 text-[#475569]">
                  {product.shortDescription}
                </p>
              </div>

              {/* Pricing */}
              <div className="rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-end gap-3">
                  <span className="text-[30px] font-extrabold text-[#0F172A]">
                    ₹{product.price.toLocaleString('en-US')}
                  </span>
                  {product.originalPrice && (
                    <span className="mb-1 text-[16px] text-[#94A3B8] line-through">
                      ₹{product.originalPrice.toLocaleString('en-US')}
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="mb-1 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[12px] font-semibold text-[#16A34A]">
                      Save ₹{(product.originalPrice - product.price).toLocaleString('en-US')}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[12px] text-[#64748B]">
                  Starting price · Min. qty: {product.minOrderQty}
                </p>
              </div>

              {/* Colour swatches */}
              <div>
                <p className="mb-2.5 text-[13px] font-semibold text-[#0F172A]">
                  Available Colours
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <span
                      key={color.name}
                      title={color.name}
                      className="flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] text-[#374151] shadow-sm"
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[#E2E8F0]"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div>
                <p className="mb-2.5 text-[13px] font-semibold text-[#0F172A]">
                  Available Sizes
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <span
                      key={size}
                      className="rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#374151]"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <QuickAddToCartButton
                  productId={product.id}
                  slug={product.slug}
                  category="Clothing, Caps & Bags"
                  productName={product.name}
                  price={product.price}
                  quantity={product.minOrderQty}
                  image={product.imageUrl}
                  customization={{
                    ...(product.colors[0] && { color: product.colors[0].name }),
                    ...(product.sizes[0] && { size: product.sizes[0] }),
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8]"
                />
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Truck, label: `Delivery in ${product.deliveryDays} days` },
                  { icon: ShieldCheck, label: 'Quality Guarantee' },
                  { icon: Package, label: 'Bulk Pricing Available' },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-1.5 rounded-[14px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3 text-center"
                  >
                    <Icon className="h-5 w-5 text-[#2563EB]" />
                    <span className="text-[11px] font-medium leading-tight text-[#475569]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Specifications */}
        <section className={`${card} ${cardPad}`}>
          <h2 className="mb-5 text-[18px] font-bold text-[#0F172A]">Specifications</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: 'Material', value: product.material },
              { label: 'Fit Type', value: product.fitType },
              { label: 'Brand', value: product.brand },
              { label: 'Delivery Time', value: `${product.deliveryDays} working days` },
              { label: 'Min. Order Qty', value: `${product.minOrderQty} piece${product.minOrderQty > 1 ? 's' : ''}` },
              { label: 'Available Sizes', value: product.sizes.join(', ') },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                  {label}
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#0F172A]">{value}</p>
              </div>
            ))}
          </div>

          {product.features.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-3 text-[15px] font-bold text-[#0F172A]">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5 text-[13px] text-[#374151]">
                    <span className="h-1.5 w-1.5 flex-none rounded-full bg-[#2563EB]" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Related Products */}
        {fallbackRelated.length > 0 && (
          <section className={`${card} ${cardPad}`}>
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 className="text-[20px] font-bold text-[#0F172A]">You May Also Like</h2>
              <Link
                href="/products/custom-dress-shirts"
                className="text-[13px] font-semibold text-[#2563EB] transition hover:underline"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {fallbackRelated.map((p) => (
                <GridProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
