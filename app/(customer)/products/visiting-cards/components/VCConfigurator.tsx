'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, FileText, Layers, ShieldCheck, ShoppingCart, Star, Upload, WandSparkles } from 'lucide-react';
import {
  paperStockOptions,
  cornerOptions,
  quantityTiers,
  type PaperStockKey,
  type CornerKey,
} from '../visitingCardsData';
import VCSpecsDrawer from './VCSpecsDrawer';
import VCProductOptionsDrawer from './VCProductOptionsDrawer';
import { useCart } from '@/components/cart/CartContext';
import { useCartEdit } from '@/components/cart/useCartEdit';
import { useDesignUpload } from '@/hooks/useDesignUpload';
import { submitCartItem } from '@/lib/addToCartFlow';
import DesignFilePreview from '@/components/shared/DesignFilePreview';
import DesignEditor from '@/components/design-editor/DesignEditor';

interface VCConfiguratorProps {
  product: {
    title: string;
    sku: string;
    rating: number;
    reviewCount: number;
    description: string;
    featureBullets: string[];
    deliveryTitle: string;
    deliveryBody: string;
    heroHighlights: string[];
  };
  imageUrl: string;
  category: string;
}

export default function VCConfigurator({ product, imageUrl, category }: VCConfiguratorProps) {
  const router = useRouter();
  const { addItem, updateItem } = useCart();
  const { cartId, editingItem } = useCartEdit();

  const [selectedStock,  setSelectedStock]  = useState<PaperStockKey>('standard-glossy');
  const [selectedCorner, setSelectedCorner] = useState<CornerKey>('standard');
  const [selectedQty,    setSelectedQty]    = useState(100);
  const [specsOpen,      setSpecsOpen]      = useState(false);
  const [optionsOpen,    setOptionsOpen]    = useState(false);
  const { file: designFile, setFile: setDesignFile, openPicker: openDesignPicker, removeFile: removeDesignFile, inputProps: designInputProps } = useDesignUpload();
  const [designerOpen, setDesignerOpen] = useState(false);

  useEffect(() => {
    if (!editingItem) return;
    const c = editingItem.customization;
    const stockMatch = paperStockOptions.find((s) => s.label === c.paperStock);
    if (stockMatch) setSelectedStock(stockMatch.key);
    const cornerMatch = cornerOptions.find((co) => co.label === c.corners);
    if (cornerMatch) setSelectedCorner(cornerMatch.key);
    if (editingItem.quantity) setSelectedQty(editingItem.quantity);
    if (editingItem.uploadedFiles?.design) setDesignFile(editingItem.uploadedFiles.design);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingItem]);

  const tier    = quantityTiers.find(t => t.qty === selectedQty) ?? quantityTiers[0];
  const stock   = paperStockOptions.find(s => s.key === selectedStock)!;
  const surcharge = stock.surcharge;
  const totalPrice = tier.basePrice + surcharge;
  const perCard    = (totalPrice / selectedQty).toFixed(2);

  const stockLabel  = stock.label;
  const cornerLabel = cornerOptions.find(c => c.key === selectedCorner)?.label ?? '';

  async function handleAddToCart() {
    const result = await submitCartItem({
      cartId: cartId ?? undefined,
      productId: product.sku,
      slug: 'visiting-cards',
      category,
      productName: product.title,
      price: totalPrice / selectedQty,
      quantity: selectedQty,
      image: imageUrl,
      route: window.location.pathname,
      customization: {
        paperStock: stockLabel,
        corners: cornerLabel,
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
      <VCSpecsDrawer
        isOpen={specsOpen} onClose={() => setSpecsOpen(false)}
        selectedStock={selectedStock} selectedCorner={selectedCorner}
        onStockChange={setSelectedStock} onCornerChange={setSelectedCorner}
      />
      <VCProductOptionsDrawer
        isOpen={optionsOpen} onClose={() => setOptionsOpen(false)}
        selectedStock={selectedStock} selectedCorner={selectedCorner}
        onStockChange={setSelectedStock} onCornerChange={setSelectedCorner}
      />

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
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          {product.title}
        </h1>

        {/* Rating */}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <span className="font-semibold text-slate-900">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount.toLocaleString()}+ reviews)</span>
          </div>
        </div>

        {/* Description */}
        <p className="mt-5 text-base leading-8 text-slate-600">{product.description}</p>

        {/* Feature bullets */}
        <ul className="mt-4 space-y-2">
          {product.featureBullets.map(b => (
            <li key={b} className="flex items-center gap-2.5 text-sm text-slate-700">
              <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">✓</span>
              {b}
            </li>
          ))}
        </ul>

        {/* Delivery */}
        <div className="mt-6 rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-5">
          <p className="font-semibold text-slate-900">{product.deliveryTitle}</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">{product.deliveryBody}</p>
        </div>

        {/* Price */}
        <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white">
          <p className="text-sm uppercase tracking-[0.22em] text-blue-200">Starting at</p>
          <div className="mt-2 flex items-end justify-between gap-4">
            <div>
              <p className="text-3xl font-semibold">₹{totalPrice.toLocaleString()}</p>
              <p className="mt-1 text-sm text-slate-300">₹{perCard} per card · {selectedQty} units</p>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3 text-right text-sm text-slate-200 space-y-0.5">
              <p className="font-semibold text-white">{stockLabel}</p>
              <p>{cornerLabel} corners</p>
            </div>
          </div>
        </div>

        {/* Configurator fields */}
        <div className="mt-8 space-y-5">

          {/* Paper stock */}
          <div>
            <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Paper Stock</label>
            <div className="relative">
              <select value={selectedStock} onChange={e => setSelectedStock(e.target.value as PaperStockKey)}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-medium text-slate-800 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                {paperStockOptions.map(s => (
                  <option key={s.key} value={s.key}>{s.label}{s.surcharge ? ` (+₹${s.surcharge})` : ''}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          {/* Corners */}
          <div>
            <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Corners</label>
            <div className="relative">
              <select value={selectedCorner} onChange={e => setSelectedCorner(e.target.value as CornerKey)}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-medium text-slate-800 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                {cornerOptions.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          {/* Quantity */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Quantity</label>
              <span className="text-sm font-medium text-blue-700">{selectedQty} units · ₹{perCard}/card</span>
            </div>
            <div className="relative">
              <select value={selectedQty} onChange={e => setSelectedQty(Number(e.target.value))}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-semibold text-slate-800 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                {quantityTiers.map(t => (
                  <option key={t.qty} value={t.qty}>{t.qty.toLocaleString()} cards — ₹{t.basePrice.toLocaleString()} (₹{t.perCard.toFixed(2)}/card)</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          {/* CTA buttons */}
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={openDesignPicker}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-white px-5 py-4 text-sm font-semibold text-blue-800 transition hover:border-blue-400 hover:bg-blue-50">
              <Upload className="h-4 w-4" />
              Upload Design
            </button>
            <button type="button" onClick={() => setDesignerOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700">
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
            {cartId ? 'Update Cart' : 'Add to Cart'} — ₹{totalPrice.toLocaleString()}
          </button>

          {/* Secondary drawers */}
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={() => setSpecsOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800">
              <FileText className="h-4 w-4" />
              Specs &amp; Templates
            </button>
            <button type="button" onClick={() => setOptionsOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800">
              <Layers className="h-4 w-4" />
              Product Options
            </button>
          </div>
        </div>

        {/* Hero highlights */}
        <div className="mt-8 grid gap-3">
          {product.heroHighlights.map(hl => (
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
          productImageUrl={imageUrl}
          selectionSummary={`${stockLabel} · ${cornerLabel} corners · ${selectedQty} units`}
          onClose={() => setDesignerOpen(false)}
          onSave={setDesignFile}
        />
      )}
    </>
  );
}
