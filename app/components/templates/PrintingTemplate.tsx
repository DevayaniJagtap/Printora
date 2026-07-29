'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronDown, ChevronRight, FileText, Layers, Minus,
  Plus, ShieldCheck, ShoppingCart, Star, Upload, WandSparkles,
} from 'lucide-react';

import type { PrintingTemplateData } from './types';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';
import ProductGallery  from '@/app/(customer)/products/custom-polo-tshirt/components/ProductGallery';
import ProductCarousel from '@/app/(customer)/products/custom-polo-tshirt/components/ProductCarousel';
import TemplateCarousel from '@/app/(customer)/products/visiting-cards/components/TemplateCarousel';
import { useCart } from '@/components/cart/CartContext';
import { useCartEdit } from '@/components/cart/useCartEdit';
import { useDesignUpload } from '@/hooks/useDesignUpload';
import { submitCartItem } from '@/lib/addToCartFlow';
import DesignFilePreview from '@/components/shared/DesignFilePreview';
import DesignEditor from '@/components/design-editor/DesignEditor';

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

// ── Inline FAQ accordion ──────────────────────────────────────

function FAQAccordion({ faqs }: { faqs: PrintingTemplateData['faqs'] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="mt-6 rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-10">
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

// ── Inline tabs ───────────────────────────────────────────────

function TabsSection({ tabs }: { tabs: NonNullable<PrintingTemplateData['detailTabs']> }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const current = tabs.find((t) => t.id === active)!;

  return (
    <section className="mt-6 rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${active === tab.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-blue-50 text-blue-800 hover:bg-blue-100'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {current && (
        <div className="mt-6 rounded-[1.75rem] bg-slate-50 p-6">
          <h2 className="text-2xl font-semibold text-slate-950">{current.label}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{current.intro}</p>
          <div className="mt-6">
            {current.bullets && (
              <div className="grid gap-3 md:grid-cols-2">
                {current.bullets.map((b) => (
                  <div key={b} className="rounded-2xl border border-white bg-white px-4 py-4 text-sm leading-6 text-slate-700 shadow-sm">{b}</div>
                ))}
              </div>
            )}
            {current.details && (
              <dl className="grid gap-3 md:grid-cols-2">
                {current.details.map((d) => (
                  <div key={d.label} className="rounded-2xl border border-white bg-white px-4 py-4 shadow-sm">
                    <dt className="text-sm font-semibold text-slate-900">{d.label}</dt>
                    <dd className="mt-2 text-sm leading-6 text-slate-600">{d.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {current.faqs && (
              <div className="space-y-3">
                {current.faqs.map((faq) => (
                  <details key={faq.question} className="rounded-2xl border border-white bg-white px-4 py-4 shadow-sm">
                    <summary className="cursor-pointer list-none pr-6 text-sm font-semibold text-slate-900">{faq.question}</summary>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{faq.answer}</p>
                  </details>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

// ── Inline configurator ───────────────────────────────────────

function PrintingConfigurator({ data }: { data: PrintingTemplateData }) {
  const { product, materialOptions, finishOptions, quantityTiers, gallery, breadcrumbs } = data;

  const router = useRouter();
  const { addItem, updateItem } = useCart();
  const { cartId, editingItem } = useCartEdit();

  const [selectedMaterial, setSelectedMaterial] = useState(materialOptions?.[0]?.key ?? '');
  const [selectedFinish,   setSelectedFinish]   = useState(finishOptions?.[0]?.key   ?? '');
  const [selectedQty,      setSelectedQty]      = useState(quantityTiers?.[0]?.qty   ?? 0);
  const { file: designFile, setFile: setDesignFile, openPicker: openDesignPicker, removeFile: removeDesignFile, inputProps: designInputProps } = useDesignUpload();
  const [designerOpen, setDesignerOpen] = useState(false);

  useEffect(() => {
    if (!editingItem) return;
    const c = editingItem.customization;
    const materialKey = materialOptions?.find((m) => m.label === c.material)?.key;
    if (materialKey) setSelectedMaterial(materialKey);
    const finishKey = finishOptions?.find((f) => f.label === c.finish)?.key;
    if (finishKey) setSelectedFinish(finishKey);
    if (editingItem.quantity) setSelectedQty(editingItem.quantity);
    if (editingItem.uploadedFiles?.design) setDesignFile(editingItem.uploadedFiles.design);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingItem]);

  const tier      = quantityTiers?.find((t) => t.qty === selectedQty) ?? quantityTiers?.[0];
  const stockMeta = materialOptions?.find((m) => m.key === selectedMaterial);
  const surcharge = stockMeta?.surcharge ?? 0;
  const totalPrice = tier ? tier.basePrice + surcharge : 0;
  const perCard    = tier ? ((totalPrice) / tier.qty).toFixed(2) : '–';

  async function handleAddToCart() {
    const result = await submitCartItem({
      cartId: cartId ?? undefined,
      productId: product.sku,
      slug: product.sku,
      category: breadcrumbs[breadcrumbs.length - 1]?.label ?? 'Printing',
      productName: product.title,
      price: tier ? totalPrice / tier.qty : 0,
      quantity: selectedQty || 1,
      image: gallery[0]?.src ?? '',
      route: window.location.pathname,
      customization: {
        ...(stockMeta && { material: stockMeta.label }),
        ...(finishOptions?.find((f) => f.key === selectedFinish) && {
          finish: finishOptions.find((f) => f.key === selectedFinish)!.label,
        }),
      },
      files: { design: designFile },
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
    <>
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

      {/* Feature bullets */}
      {product.featureBullets.length > 0 && (
        <ul className="mt-4 space-y-2">
          {product.featureBullets.map((b) => (
            <li key={b} className="flex items-center gap-2.5 text-sm text-slate-700">
              <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">✓</span>
              {b}
            </li>
          ))}
        </ul>
      )}

      {/* Delivery */}
      <div className="mt-6 rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-5">
        <p className="font-semibold text-slate-900">{product.deliveryTitle}</p>
        <p className="mt-1 text-sm leading-6 text-slate-600">{product.deliveryBody}</p>
      </div>

      {/* Price card */}
      {tier && (
        <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white">
          <p className="text-sm uppercase tracking-[0.22em] text-blue-200">Starting at</p>
          <div className="mt-2 flex items-end justify-between gap-4">
            <div>
              <p className="text-3xl font-semibold">₹{totalPrice.toLocaleString()}</p>
              <p className="mt-1 text-sm text-slate-300">₹{perCard} per unit · {selectedQty} units</p>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3 text-right text-sm text-slate-200 space-y-0.5">
              <p className="font-semibold text-white">{stockMeta?.label ?? 'Standard'}</p>
              <p>{finishOptions?.find((f) => f.key === selectedFinish)?.label ?? 'Standard'}</p>
            </div>
          </div>
        </div>
      )}

      {/* Selectors */}
      <div className="mt-8 space-y-5">
        {/* Material */}
        {materialOptions && materialOptions.length > 0 && (
          <div>
            <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              {materialOptions[0].surcharge !== undefined ? 'Material / Stock' : 'Option'}
            </label>
            <div className="relative">
              <select
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value)}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-medium text-slate-800 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {materialOptions.map((m) => (
                  <option key={m.key} value={m.key}>
                    {m.label}{m.surcharge ? ` (+₹${m.surcharge})` : ''}
                    {m.badge ? ` — ${m.badge}` : ''}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        )}

        {/* Finish */}
        {finishOptions && finishOptions.length > 0 && (
          <div>
            <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Finish / Option</label>
            <div className="relative">
              <select
                value={selectedFinish}
                onChange={(e) => setSelectedFinish(e.target.value)}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-medium text-slate-800 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {finishOptions.map((f) => <option key={f.key} value={f.key}>{f.label}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        )}

        {/* Quantity */}
        {quantityTiers && quantityTiers.length > 0 && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Quantity</label>
              <span className="text-sm font-medium text-blue-700">
                {selectedQty.toLocaleString()} units · ₹{perCard}/unit
              </span>
            </div>
            <div className="relative">
              <select
                value={selectedQty}
                onChange={(e) => setSelectedQty(Number(e.target.value))}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-semibold text-slate-800 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {quantityTiers.map((t) => (
                  <option key={t.qty} value={t.qty}>
                    {t.qty.toLocaleString()} units — ₹{t.basePrice.toLocaleString()} (₹{t.perCard.toFixed(2)}/unit)
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={openDesignPicker} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-white px-5 py-4 text-sm font-semibold text-blue-800 transition hover:border-blue-400 hover:bg-blue-50">
            <Upload className="h-4 w-4" /> Upload Design
          </button>
          <button type="button" onClick={() => setDesignerOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700">
            <WandSparkles className="h-4 w-4" /> Browse Designs
          </button>
        </div>
        <input {...designInputProps} />
        {designFile && <DesignFilePreview file={designFile} onRemove={removeDesignFile} />}
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700 active:scale-95"
        >
          <ShoppingCart className="h-4 w-4" />
          {cartId ? 'Update Cart' : 'Add to Cart'} — ₹{totalPrice.toLocaleString()}
        </button>
        <div className="grid gap-3 sm:grid-cols-2">
          <button type="button" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800">
            <FileText className="h-4 w-4" /> Specs &amp; Templates
          </button>
          <button type="button" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800">
            <Layers className="h-4 w-4" /> Product Options
          </button>
        </div>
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

    {designerOpen && (
      <DesignEditor
        productName={product.title}
        productImageUrl={gallery[0]?.src ?? ''}
        selectionSummary={`${stockMeta?.label ?? 'Standard'} · ${selectedQty} units`}
        onClose={() => setDesignerOpen(false)}
        onSave={setDesignFile}
      />
    )}
    </>
  );
}

// ── Main template ─────────────────────────────────────────────

export default function PrintingTemplate({ data }: { data: PrintingTemplateData }) {
  return (
    <main className="min-h-screen bg-[#F0F4FF]">
      <div className="mx-auto max-w-[1700px] px-4 py-6 sm:px-6 lg:px-8">

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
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

        {/* Hero: Gallery + Configurator */}
        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <ProductGallery
            images={data.gallery}
            favouriteItem={{
              id: data.product.sku,
              slug: data.product.sku,
              name: data.product.title,
              imageUrl: data.gallery[0]?.src ?? '',
              priceDisplay: data.quantityTiers?.[0] ? `₹${data.quantityTiers[0].basePrice.toLocaleString()}` : 'View price',
              category: 'Visiting Cards',
              route: data.breadcrumbs[data.breadcrumbs.length - 1]?.href ?? '/products/visiting-cards',
            } satisfies FavouriteItem}
          />
          <PrintingConfigurator data={data} />
        </section>

        {/* Detail Tabs */}
        {data.detailTabs && data.detailTabs.length > 0 && (
          <TabsSection tabs={data.detailTabs} />
        )}

        {/* Template Carousel */}
        {data.popularTemplates && data.popularTemplates.length > 0 && (
          <div className="mt-6">
            <TemplateCarousel templates={data.popularTemplates as any} />
          </div>
        )}

        {/* Why Printora / Info section */}
        <section className="mt-6 rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
                {data.infoSection.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                {data.infoSection.heading}
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                {data.infoSection.description}
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {data.infoSection.features.map(({ heading, body }) => (
                  <div key={heading} className="rounded-2xl border border-blue-100 bg-slate-50 p-5">
                    <h3 className="text-sm font-semibold text-slate-950">{heading}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative hidden aspect-square overflow-hidden rounded-[1.75rem] lg:block">
              <Image
                src={data.infoSection.promoImage}
                alt={`${data.product.title} by Printora`}
                fill
                sizes="420px"
                className="object-cover"
              />
              <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/10" />
            </div>
          </div>
        </section>

        {/* Related Products */}
        <div className="mt-6">
          <ProductCarousel title="Related Products" eyebrow="You may also like" items={data.relatedProducts} />
        </div>

        {/* Frequently Bought Together */}
        <div className="mt-6">
          <ProductCarousel title="Frequently Bought Together" eyebrow="Complete your order" items={data.frequentlyBoughtTogether} />
        </div>

        {/* Reviews */}
        <section className="mt-6 rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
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
                {review.response && (
                  <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-800">
                    <span className="font-semibold">Printora reply: </span>{review.response}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <FAQAccordion faqs={data.faqs} />

        <div className="h-16" />
      </div>
    </main>
  );
}
