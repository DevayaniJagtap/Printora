'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ChevronDown, FileText, Scissors, ShieldCheck, ShoppingCart, Star, Upload, WandSparkles, Zap } from 'lucide-react';
import { bagColors, brandingMethods, productConfig, type BrandingMethod } from '../embroideredLaptopBagData';
import ELBSpecsDrawer from './ELBSpecsDrawer';
import { useCart } from '@/components/cart/CartContext';
import { useCartEdit } from '@/components/cart/useCartEdit';
import { parsePriceString } from '@/lib/cart';
import { useDesignUpload } from '@/hooks/useDesignUpload';
import { submitCartItem } from '@/lib/addToCartFlow';
import DesignFilePreview from '@/components/shared/DesignFilePreview';
import DesignEditor from '@/components/design-editor/DesignEditor';

interface ELBCustomizationProps {
  product: {
    title: string; subtitle: string; sku: string;
    rating: number; reviewCount: number;
    price: string; priceTo: string; priceCaption: string;
    description: string; deliveryTitle: string; deliveryBody: string;
    heroHighlights: string[]; quantities: number[];
  };
  imageUrl: string;
  category: string;
}

export default function ELBCustomization({ product, imageUrl, category }: ELBCustomizationProps) {
  const router = useRouter();
  const { addItem, updateItem } = useCart();
  const { cartId, editingItem } = useCartEdit();

  // Defaults to the first colour so "Add to Cart" always has a real
  // selection recorded — previously started unselected, so a bag added
  // without opening the colour picker silently had no colour on the order.
  const [selectedColorKey,   setSelectedColorKey]   = useState<string | null>(bagColors[0]?.key ?? null);
  const [brandingMethod,     setBrandingMethod]      = useState<BrandingMethod>('embroidery');
  const [selectedQuantity,   setSelectedQuantity]    = useState(product.quantities[0]);
  const [specsDrawerOpen,    setSpecsDrawerOpen]     = useState(false);
  const { file: designFile, setFile: setDesignFile, openPicker: openDesignPicker, removeFile: removeDesignFile, inputProps: designInputProps } = useDesignUpload();
  const [designerOpen, setDesignerOpen] = useState(false);

  useEffect(() => {
    if (!editingItem) return;
    const c = editingItem.customization;
    const colorMatch = bagColors.find((col) => col.label === c.color);
    if (colorMatch) setSelectedColorKey(colorMatch.key);
    const methodMatch = brandingMethods.find((m) => m.label === c.brandingMethod);
    if (methodMatch) setBrandingMethod(methodMatch.key);
    if (editingItem.quantity) setSelectedQuantity(editingItem.quantity);
    if (editingItem.uploadedFiles?.design) setDesignFile(editingItem.uploadedFiles.design);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingItem]);

  const selectedColor = bagColors.find((c) => c.key === selectedColorKey);

  async function handleAddToCart() {
    if (!selectedColor) {
      window.alert('Please choose a colour before adding this to your cart.');
      return;
    }

    const result = await submitCartItem({
      cartId: cartId ?? undefined,
      productId: product.sku,
      slug: product.sku,
      category,
      productName: product.title,
      price: parsePriceString(product.price),
      quantity: selectedQuantity,
      image: imageUrl,
      route: window.location.pathname,
      customization: {
        color: selectedColor.label,
        brandingMethod: brandingMethods.find((m) => m.key === brandingMethod)?.label ?? brandingMethod,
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
      <ELBSpecsDrawer isOpen={specsDrawerOpen} onClose={() => setSpecsDrawerOpen(false)} />

      <div className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-[0_20px_60px_rgba(37,99,235,0.12)] sm:p-8">

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
            Printora originals
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            SKU {product.sku}
          </span>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            {productConfig.setupFee}
          </span>
        </div>

        {/* Title */}
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          {product.title}
        </h1>
        <p className="mt-1 text-base text-slate-500">{product.subtitle}</p>

        {/* Rating */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[1,2,3,4,5].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <span className="font-semibold text-slate-900">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount} reviews)</span>
          </div>
        </div>

        {/* Description */}
        <p className="mt-5 text-base leading-8 text-slate-600">{product.description}</p>

        {/* Delivery info */}
        <div className="mt-6 rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-5">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 flex-none text-blue-600" />
            <p className="font-semibold text-slate-900">{product.deliveryTitle}</p>
          </div>
          <p className="mt-1 text-sm leading-6 text-slate-600">{product.deliveryBody}</p>
        </div>

        {/* Price card */}
        <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white">
          <p className="text-sm uppercase tracking-[0.22em] text-blue-200">Starting at</p>
          <div className="mt-2 flex items-end justify-between gap-4">
            <div>
              <p className="text-3xl font-semibold">
                {product.price}
                <span className="ml-2 text-lg text-slate-400">– {product.priceTo}</span>
              </p>
              <p className="mt-1 text-sm text-slate-300">{product.priceCaption}</p>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3 text-right text-sm text-slate-200">
              <p className="font-semibold text-white">{selectedQuantity} units</p>
              {selectedColor && (
                <p className="mt-0.5 font-semibold text-blue-300">{selectedColor.label}</p>
              )}
              <p className="mt-0.5 text-slate-400">
                {brandingMethods.find((m) => m.key === brandingMethod)?.label}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-6">

          {/* ── Branding Method ── */}
          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Branding Method
            </h2>
            <div className="space-y-2">
              {brandingMethods.map(({ key, label, desc }) => {
                const isActive = brandingMethod === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setBrandingMethod(key)}
                    className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
                      isActive ? 'border-blue-500 bg-blue-50' : 'border-blue-100 bg-white hover:border-blue-300'
                    }`}
                  >
                    <div className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 ${
                      isActive ? 'border-blue-600 bg-blue-600' : 'border-slate-300 bg-white'
                    }`}>
                      {isActive && <Check className="h-3 w-3 text-white" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Scissors className="h-4 w-4 text-blue-600" />
                        <p className={`text-sm font-semibold leading-5 ${isActive ? 'text-blue-900' : 'text-slate-700'}`}>
                          {label}
                        </p>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">{desc}</p>
                    </div>
                    {isActive && (
                      <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                        Selected
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Color ── */}
          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Bag Colour
              </h2>
              {selectedColor && (
                <span className="text-sm font-medium text-blue-700">{selectedColor.label}</span>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              {bagColors.map((color) => {
                const isSelected = color.key === selectedColorKey;
                return (
                  <button
                    key={color.key}
                    type="button"
                    onClick={() => setSelectedColorKey(color.key)}
                    className={`flex items-center gap-3 rounded-2xl border px-3 py-2.5 transition ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50 text-blue-900'
                        : 'border-blue-100 bg-white text-slate-700 hover:border-blue-300'
                    }`}
                  >
                    <span
                      className="relative inline-flex h-6 w-6 flex-none items-center justify-center rounded-full border border-slate-200"
                      style={{ backgroundColor: color.value }}
                    >
                      {isSelected && (
                        <Check className="h-3.5 w-3.5 drop-shadow" style={{ color: '#ffffff' }} />
                      )}
                    </span>
                    <span className="text-sm font-medium">{color.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Quantity ── */}
          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Quantity
              </h2>
              <span className="text-sm font-medium text-blue-700">{selectedQuantity} units</span>
            </div>
            <div className="relative mt-3">
              <select
                value={selectedQuantity}
                onChange={(e) => setSelectedQuantity(Number(e.target.value))}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-semibold text-slate-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {product.quantities.map((q) => (
                  <option key={q} value={q}>{q} units</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          {/* ── CTAs ── */}
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={openDesignPicker}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
            >
              <Upload className="h-4 w-4" />
              Upload Design
            </button>
            <button
              type="button"
              onClick={() => setDesignerOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-white px-5 py-4 text-sm font-semibold text-blue-800 transition hover:border-blue-400 hover:bg-blue-50"
            >
              <WandSparkles className="h-4 w-4" />
              Browse Designs
            </button>
          </div>
          <input {...designInputProps} />
          {designFile && <DesignFilePreview file={designFile} onRemove={removeDesignFile} />}

          <button
            type="button"
            onClick={handleAddToCart}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700 active:scale-95"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartId ? 'Update Cart' : 'Add to Cart'}
          </button>

          {/* ── Specs & Templates ── */}
          <button
            type="button"
            onClick={() => setSpecsDrawerOpen(true)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
          >
            <FileText className="h-4 w-4" />
            Specs &amp; Templates
          </button>
        </div>

        {/* Hero highlights */}
        <div className="mt-8 grid gap-3">
          {product.heroHighlights.map((hl) => (
            <div
              key={hl}
              className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700"
            >
              <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-blue-600" />
              <span>{hl}</span>
            </div>
          ))}
        </div>
      </div>

      {designerOpen && (
        <DesignEditor
          productName={product.title}
          productImageUrl={imageUrl}
          selectionSummary={`${selectedColor?.label ?? 'No colour selected'} · ${selectedQuantity} units`}
          onClose={() => setDesignerOpen(false)}
          onSave={setDesignFile}
        />
      )}
    </>
  );
}
