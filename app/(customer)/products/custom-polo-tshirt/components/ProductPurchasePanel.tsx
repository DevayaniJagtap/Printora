'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, FileText, PackageCheck, Ruler, ShieldCheck, ShoppingCart, Star, Upload, WandSparkles } from 'lucide-react';
import type { SwatchColor } from '../customPoloData';
import SizeGuideModal from './SizeGuideModal';
import SpecsTemplatesDrawer from '../../../../components/product/SpecsTemplatesDrawer';
import type { SizeKey } from '../../../../components/product/apparelTemplates';
import { useCart } from '@/components/cart/CartContext';
import { useCartEdit } from '@/components/cart/useCartEdit';
import { parsePriceString } from '@/lib/cart';
import { useDesignUpload } from '@/hooks/useDesignUpload';
import { submitCartItem } from '@/lib/addToCartFlow';
import DesignFilePreview from '@/components/shared/DesignFilePreview';
import DesignEditor from '@/components/design-editor/DesignEditor';

type ProductPurchasePanelProps = {
  product: {
    title: string;
    sku: string;
    rating: number;
    reviewCount: number;
    price: string;
    priceCaption: string;
    description: string;
    deliveryTitle: string;
    deliveryBody: string;
    colors: SwatchColor[];
    quantities: number[];
    heroHighlights: string[];
  };
  imageUrl: string;
  category: string;
};

export default function ProductPurchasePanel({ product, imageUrl, category }: ProductPurchasePanelProps) {
  const router = useRouter();
  const { addItem, updateItem } = useCart();
  const { cartId, editingItem } = useCartEdit();

  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedQuantity, setSelectedQuantity] = useState(product.quantities[0]);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [specsDrawerOpen, setSpecsDrawerOpen] = useState(false);
  // Defaults to 'M' so "Add to Cart" always has a real size recorded —
  // previously started unselected, and size is only ever changed via the
  // Specs & Templates drawer, so a shirt added without opening that drawer
  // silently had no size on the order.
  const [selectedSize, setSelectedSize] = useState<SizeKey | null>('M');
  const { file: designFile, setFile: setDesignFile, openPicker: openDesignPicker, removeFile: removeDesignFile, inputProps: designInputProps } = useDesignUpload();
  const [designerOpen, setDesignerOpen] = useState(false);

  useEffect(() => {
    if (!editingItem) return;
    const c = editingItem.customization;
    const colorMatch = product.colors.find((col) => col.name === c.color || col.label === c.color);
    if (colorMatch) setSelectedColor(colorMatch.name);
    if (editingItem.quantity) setSelectedQuantity(editingItem.quantity);
    if (typeof c.size === 'string') setSelectedSize(c.size as SizeKey);
    if (editingItem.uploadedFiles?.design) setDesignFile(editingItem.uploadedFiles.design);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingItem]);

  async function handleAddToCart() {
    if (!selectedSize) {
      window.alert('Please choose a size before adding this to your cart.');
      return;
    }

    const colorMeta = product.colors.find((c) => c.name === selectedColor);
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
        ...(colorMeta && { color: colorMeta.label }),
        size: selectedSize,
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
    <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    <SpecsTemplatesDrawer
      isOpen={specsDrawerOpen}
      onClose={() => setSpecsDrawerOpen(false)}
      selectedSize={selectedSize}
      onSizeChange={(size) => setSelectedSize(size)}
      productTitle={product.title}
    />
    <div className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-[0_20px_60px_rgba(37,99,235,0.12)] sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
          Printora originals
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          SKU {product.sku}
        </span>
      </div>

      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{product.title}</h1>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-amber-400">
            {[1, 2, 3, 4, 5].map((item) => (
              <Star key={item} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <span className="font-semibold text-slate-900">{product.rating.toFixed(1)}</span>
          <span>({product.reviewCount} reviews)</span>
        </div>
      </div>

      <p className="mt-5 text-base leading-8 text-slate-600">{product.description}</p>

      <div className="mt-6 rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-5">
        <div className="flex items-start gap-3">
          <PackageCheck className="mt-0.5 h-5 w-5 text-blue-700" />
          <div>
            <p className="font-semibold text-slate-900">{product.deliveryTitle}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{product.deliveryBody}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white">
        <p className="text-sm uppercase tracking-[0.22em] text-blue-200">Starting at</p>
        <div className="mt-2 flex items-end justify-between gap-4">
          <div>
            <p className="text-3xl font-semibold">{product.price}</p>
            <p className="mt-1 text-sm text-slate-300">{product.priceCaption}</p>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-3 text-right text-sm text-slate-200">
            <p className="font-semibold text-white">{selectedQuantity} units</p>
            <p>{selectedColor}</p>
            {selectedSize && (
              <p className="mt-0.5 font-semibold text-blue-300">Size {selectedSize}</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        <div>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Choose color</h2>
            <span className="text-sm font-medium text-blue-700">{selectedColor}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            {product.colors.map((color) => {
              const isSelected = color.name === selectedColor;

              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color.name)}
                  className={`flex items-center gap-3 rounded-2xl border px-3 py-2 transition ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50 text-blue-900'
                      : 'border-blue-100 bg-white text-slate-700 hover:border-blue-300'
                  }`}
                >
                  <span className="relative inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200" style={{ backgroundColor: color.value }}>
                    {isSelected ? <Check className="h-3.5 w-3.5 text-white drop-shadow" /> : null}
                  </span>
                  <span className="text-sm font-medium">{color.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Select quantity</h2>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-blue-700">{selectedQuantity} units</span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:border-blue-400 hover:bg-blue-100"
              >
                <Ruler className="h-3 w-3" />
                View Size Guide
              </button>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {product.quantities.map((quantity) => {
              const isSelected = quantity === selectedQuantity;

              return (
                <button
                  key={quantity}
                  type="button"
                  onClick={() => setSelectedQuantity(quantity)}
                  className={`rounded-2xl border px-3 py-3 text-sm font-semibold transition ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                      : 'border-blue-100 bg-white text-slate-700 hover:border-blue-300'
                  }`}
                >
                  {quantity}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={openDesignPicker}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-white px-5 py-4 text-sm font-semibold text-blue-800 transition hover:border-blue-400 hover:bg-blue-50"
          >
            <Upload className="h-4 w-4" />
            Upload Design
          </button>
          <button
            type="button"
            onClick={() => setDesignerOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
          >
            <WandSparkles className="h-4 w-4" />
            Start Designing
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

        {/* Specs & Templates button */}
        <button
          type="button"
          onClick={() => setSpecsDrawerOpen(true)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
        >
          <FileText className="h-4 w-4" />
          Specs &amp; Templates
          {selectedSize && (
            <span className="ml-auto rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700">
              Size {selectedSize}
            </span>
          )}
        </button>
      </div>

      <div className="mt-8 grid gap-3">
        {product.heroHighlights.map((highlight) => (
          <div key={highlight} className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
            <ShieldCheck className="mt-0.5 h-4 w-4 text-blue-600" />
            <span>{highlight}</span>
          </div>
        ))}
      </div>
    </div>

    {designerOpen && (
      <DesignEditor
        productName={product.title}
        productImageUrl={imageUrl}
        selectionSummary={`${selectedColor}${selectedSize ? ` · Size ${selectedSize}` : ''} · ${selectedQuantity} units`}
        onClose={() => setDesignerOpen(false)}
        onSave={setDesignFile}
      />
    )}
    </>
  );
}
