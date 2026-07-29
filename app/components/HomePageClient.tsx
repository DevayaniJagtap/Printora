'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Sparkles, Star, SwatchBook } from 'lucide-react';
import type { FlatCatalogProduct } from '@/actions/catalog';
import type { CarouselProduct } from './ProductCard';
import ActiveFilters from './ActiveFilters';
import ExploreByCategorySection from './ExploreByCategorySection';
import FiltersSidebar from './FiltersSidebar';
import PopularProductsCarousel from './PopularProductsCarousel';
import ProductGrid from './ProductGrid';
import TrendingProductsCarousel from './TrendingProductsCarousel';
import {
  categoryOptions,
  colorOptions,
  deliveryOptions,
  priceRangeOptions,
  productsData,
  type DeliveryType,
  type PriceRange,
  type ProductCategory,
  type ProductColor,
} from '../(customer)/dashboard/productsData';

const promoPanels = [
  {
    title: 'Keep every celebration in circulation',
    subtitle: 'Photo keepsakes, mugs and wall-ready canvas pieces.',
    imageUrl:
      'https://cms.cloudinary.vpsvc.com/image/upload/c_scale,dpr_auto,f_auto,w_1920/India%20LOB/NVHP/New%20Home%20Page/Production/14th%20Nov%202024/IN_Photo-Album_Wedding_Marquee_01',
    actions: ['Photo Albums', 'Mugs', 'Canvas Prints'],
  },
  {
    title: 'Dress your brand with clarity',
    subtitle: 'Polos, tees and caps configured for teams that need consistency.',
    imageUrl:
      'https://cms.cloudinary.vpsvc.com/image/upload/c_scale,dpr_auto,f_auto,w_1920/India%20LOB/NVHP/New%20Home%20Page/Production/3rd%20Feb%202025/IN_Polo_PrintedT-Shirts_Marquee_01_1',
    actions: ['Custom Polo T-shirts', 'Custom T-shirts', 'Caps'],
  },
];

// Maps each "Featured Collections" action chip to its real, existing route —
// same lookup style as the "Explore by Category" section above, reusing the
// same bespoke pages where one already exists and falling back to the
// matching /category/[slug] page otherwise.
const PROMO_ACTION_HREFS: Record<string, string> = {
  'Photo Albums': '/category/photo-albums',
  'Mugs': '/category/drinkware',
  'Canvas Prints': '/category/canvas-prints',
  'Custom Polo T-shirts': '/products/custom-polo-tshirt',
  'Custom T-shirts': '/category/t-shirts',
  'Caps': '/clothing-bags/custom-caps',
};

function promoActionHref(action: string): string {
  return PROMO_ACTION_HREFS[action] ?? '/dashboard';
}

const featurePoints = [
  {
    title: 'Small runs still look premium',
    text: 'Order one item for a prototype or launch in volume without changing the design quality.',
  },
  {
    title: 'Built for crisp brand systems',
    text: 'Printora keeps product lines visually aligned across cards, apparel, packaging and signage.',
  },
  {
    title: 'Support that fixes issues fast',
    text: "If something arrives wrong, we'll help replace it quickly so your rollout keeps moving.",
  },
];

const matchesPriceRange = (price: number, selectedRanges: PriceRange[]) => {
  if (selectedRanges.length === 0) {
    return true;
  }

  return selectedRanges.some((range) => {
    if (range === 'Under ₹500') {
      return price < 500;
    }

    if (range === '₹500–₹1000') {
      return price >= 500 && price <= 1000;
    }

    return price > 1000;
  });
};

const toggleValue = <T,>(items: T[], value: T) =>
  items.includes(value) ? items.filter((item) => item !== value) : [...items, value];

export default function HomePageClient({
  exploreProducts,
  popularProducts,
  trendingProducts,
}: {
  exploreProducts: FlatCatalogProduct[];
  popularProducts: CarouselProduct[];
  trendingProducts: CarouselProduct[];
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<ProductCategory[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<PriceRange[]>([]);
  const [selectedColors, setSelectedColors] = useState<ProductColor[]>([]);
  const [selectedDeliveryTypes, setSelectedDeliveryTypes] = useState<DeliveryType[]>([]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return productsData.filter((product) => {
      const matchesSearch =
        normalizedSearch.length === 0 || product.name.toLowerCase().includes(normalizedSearch);
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const matchesColor = selectedColors.length === 0 || selectedColors.includes(product.color);
      const matchesDelivery =
        selectedDeliveryTypes.length === 0 || selectedDeliveryTypes.includes(product.deliveryType);
      const matchesPrice = matchesPriceRange(product.price, selectedPriceRanges);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesColor &&
        matchesDelivery &&
        matchesPrice
      );
    });
  }, [searchTerm, selectedCategories, selectedColors, selectedDeliveryTypes, selectedPriceRanges]);

  const visibleCategories = useMemo(
    () =>
      Array.from(new Set(filteredProducts.map((product) => product.category))).sort() as ProductCategory[],
    [filteredProducts]
  );

  const activeFilterLabels = useMemo(() => {
    const searchBadge = searchTerm.trim() ? [`Search: ${searchTerm.trim()}`] : [];

    return [
      ...searchBadge,
      ...selectedCategories,
      ...selectedPriceRanges,
      ...selectedColors,
      ...selectedDeliveryTypes,
    ];
  }, [searchTerm, selectedCategories, selectedPriceRanges, selectedColors, selectedDeliveryTypes]);

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategories([]);
    setSelectedPriceRanges([]);
    setSelectedColors([]);
    setSelectedDeliveryTypes([]);
  };

  const removeFilterBadge = (value: string) => {
    if (value.startsWith('Search: ')) {
      setSearchTerm('');
      return;
    }

    if (categoryOptions.includes(value as ProductCategory)) {
      setSelectedCategories((current) => current.filter((item) => item !== value));
      return;
    }

    if (priceRangeOptions.includes(value as PriceRange)) {
      setSelectedPriceRanges((current) => current.filter((item) => item !== value));
      return;
    }

    if (colorOptions.includes(value as ProductColor)) {
      setSelectedColors((current) => current.filter((item) => item !== value));
      return;
    }

    if (deliveryOptions.includes(value as DeliveryType)) {
      setSelectedDeliveryTypes((current) => current.filter((item) => item !== value));
    }
  };

  // Shared section container class — single source of truth
  const card = "rounded-[32px] border border-[#D9E2EC] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]";
  const cardPad = "p-8 md:p-12";
  const eyebrow = "text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]";
  const sectionHeading = "mt-1.5 text-[26px] font-semibold tracking-tight text-[#0F172A] sm:text-[30px]";

  return (
    <div className="w-full bg-[#F1F5F9] font-sans text-[#0F172A] antialiased">
      <div className="mx-auto max-w-[1700px] space-y-6 px-4 py-8 sm:px-6 lg:px-6">

        {/* ── 1. Explore by Category ── */}
        <section className={`${card} ${cardPad}`}>
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className={eyebrow}>Product landscape</p>
              <h2 className={sectionHeading}>Explore by category</h2>
            </div>
            <Link
              href="/dashboard"
              className="hidden items-center gap-1.5 rounded-full border border-[#D9E2EC] bg-[#F8FAFC] px-4 py-2 text-[13px] font-medium text-[#475569] transition hover:border-[#2563EB] hover:text-[#2563EB] md:flex"
            >
              View all
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <ExploreByCategorySection products={exploreProducts} />
        </section>

        {/* ── 2. Custom Print Delivered with Care (Hero) ── */}
        <section className={`${card} ${cardPad}`}>
          <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">

            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D9E2EC] bg-[#F8FAFC] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#475569]">
                <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
                Printora Brand System
              </div>

              <h1 className="mt-5 max-w-[580px] text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F172A] sm:text-[40px] lg:text-[46px]">
                Custom print, delivered with care.
              </h1>

              <p className="mt-5 max-w-lg text-[16px] leading-7 text-[#475569]">
                Stationery, apparel, signage and branded gifts — all from one polished place.
                Built for teams that care about quality and consistency.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="rounded-lg bg-[#2563EB] px-6 py-3 text-[14px] font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Shop all products
                </Link>
                <Link
                  href="/samples"
                  className="rounded-lg border border-[#D9E2EC] bg-white px-6 py-3 text-[14px] font-semibold text-[#0F172A] transition hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  Build a sample kit
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#E2E8F0] pt-8">
                {[
                  ['240+', 'Products available'],
                  ['24 hrs', 'Proof turnaround'],
                  ['Low MOQ', 'No bulk minimum'],
                ].map(([value, label]) => (
                  <div key={label}>
                    <div className="text-[22px] font-bold text-[#0F172A]">{value}</div>
                    <div className="mt-0.5 text-[12px] leading-5 text-[#475569]">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: benefit cards */}
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                  <Star className="h-4 w-4" />
                  Designed for
                </div>
                <div className="mt-4 space-y-3">
                  {[
                    'Business cards and stationery for client-facing teams',
                    'Uniform apparel, polos and shirts for internal identity',
                    'Packaging, stickers and signage for launch-ready campaigns',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-[14px] leading-6 text-[#475569]">
                      <div className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#2563EB]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#1E3A5F] bg-[#0F172A] p-6 text-white">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
                  Why Choose Printora
                </div>
                <ul className="mt-4 space-y-2.5">
                  {[
                    'Premium quality printing',
                    'Fast production and delivery',
                    'Low minimum order quantities',
                    'Easy online customization',
                    'Bulk order discounts',
                    'Dedicated support',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[13px] text-slate-300">
                      <div className="h-1.5 w-1.5 flex-none rounded-full bg-[#60A5FA]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. Our Most Popular Products ── */}
        <section className={`${card} ${cardPad}`}>
          <PopularProductsCarousel products={popularProducts} />
        </section>

        {/* ── 4. Trending Products ── */}
        <section className={`${card} ${cardPad}`}>
          <TrendingProductsCarousel products={trendingProducts} />
        </section>

        {/* ── 5. Browse & Filter Products ── */}
        <section className={`${card} ${cardPad}`}>
          <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className={eyebrow}>Printora catalog</p>
              <h2 className={sectionHeading}>Browse &amp; filter products</h2>
              <p className="mt-2 max-w-xl text-[14px] leading-6 text-[#475569]">
                Search by name, combine filters, and narrow the catalog without leaving the page.
              </p>
            </div>
            <div className="flex-none rounded-lg border border-[#D9E2EC] bg-[#F8FAFC] px-4 py-2.5 text-[13px] font-medium text-[#475569]">
              {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'} shown
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
            <FiltersSidebar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              categoryOptions={categoryOptions}
              priceRangeOptions={priceRangeOptions}
              colorOptions={colorOptions}
              deliveryOptions={deliveryOptions}
              selectedCategories={selectedCategories}
              selectedPriceRanges={selectedPriceRanges}
              selectedColors={selectedColors}
              selectedDeliveryTypes={selectedDeliveryTypes}
              onToggleCategory={(value) => setSelectedCategories((current) => toggleValue(current, value))}
              onTogglePriceRange={(value) => setSelectedPriceRanges((current) => toggleValue(current, value))}
              onToggleColor={(value) => setSelectedColors((current) => toggleValue(current, value))}
              onToggleDelivery={(value) => setSelectedDeliveryTypes((current) => toggleValue(current, value))}
              onClearAll={clearAllFilters}
            />
            <div className="space-y-6">
              <ActiveFilters
                filters={activeFilterLabels}
                onRemove={removeFilterBadge}
                onClear={clearAllFilters}
              />
              <ProductGrid products={filteredProducts} visibleCategories={visibleCategories} />
            </div>
          </div>
        </section>

        {/* ── 6. Featured Collections ── */}
        <section className={`${card} ${cardPad}`}>
          <div className="mb-8">
            <p className={eyebrow}>Featured collections</p>
            <h2 className={sectionHeading}>Explore what&apos;s possible</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {promoPanels.map((panel) => (
              <article
                key={panel.title}
                className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition hover:border-[#2563EB]/30 hover:shadow-md"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#F8FAFC]">
                  <div
                    className="h-full w-full bg-cover bg-center transition duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${panel.imageUrl}')` }}
                    role="img"
                    aria-label={panel.title}
                  />
                </div>
                <div className="p-6">
                  <p className={eyebrow}>Printora collection</p>
                  <h3 className="mt-2 text-[20px] font-semibold leading-snug text-[#0F172A]">
                    {panel.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-6 text-[#475569]">{panel.subtitle}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {panel.actions.map((action) => (
                      <Link
                        key={action}
                        href={promoActionHref(action)}
                        className="rounded-lg border border-[#D9E2EC] bg-[#F8FAFC] px-4 py-2 text-[13px] font-medium text-[#0F172A] transition hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                      >
                        {action}
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── 7. Why Teams Choose + Newsletter ── */}
        <section className={`${card} ${cardPad}`}>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">

            {/* Why teams choose */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                <SwatchBook className="h-4 w-4" />
                Why teams choose Printora
              </div>
              <div className="mt-6 space-y-6">
                {featurePoints.map((item) => (
                  <div key={item.title} className="border-b border-[#E2E8F0] pb-5 last:border-0 last:pb-0">
                    <h3 className="text-[17px] font-semibold text-[#0F172A]">{item.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-6 text-[#475569]">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0]">
              <div className="grid h-full md:grid-cols-[1fr_1.1fr]">
                <div
                  className="min-h-[220px] bg-cover bg-center md:min-h-0"
                  style={{
                    backgroundImage:
                      "url('https://cms.cloudinary.vpsvc.com/image/upload/f_auto,q_auto,w_960/v1738935047/India%20LOB/Email%20Signup/Email_Signup_Banner_Visiting_card.png')",
                  }}
                />
                <div className="flex flex-col justify-center p-7">
                  <p className={eyebrow}>Stay in the loop</p>
                  <h3 className="mt-2 text-[22px] font-semibold leading-snug text-[#0F172A]">
                    Join Printora updates
                  </h3>
                  <p className="mt-2 text-[13px] leading-6 text-[#475569]">
                    Get launch notes, product drops and occasional offers for your first order.
                  </p>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="mt-5 h-11 rounded-lg border border-[#D9E2EC] bg-[#F8FAFC] px-4 text-[14px] text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
                    suppressHydrationWarning
                  />
                  <button type="button" className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-blue-700">
                    Subscribe
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
