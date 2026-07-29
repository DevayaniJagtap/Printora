'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { SizeKey } from './apparelTemplates';
import DesignSpecs from './DesignSpecs';
import SizeSelector from './SizeSelector';
import TemplateDownloads from './TemplateDownloads';
import TemplatePreview from './TemplatePreview';

interface SpecsTemplatesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSize: SizeKey | null;
  onSizeChange: (size: SizeKey) => void;
  productTitle?: string;
}

export default function SpecsTemplatesDrawer({
  isOpen,
  onClose,
  selectedSize,
  onSizeChange,
  productTitle = 'Polo T-Shirt',
}: SpecsTemplatesDrawerProps) {
  // Lock body scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Drawer panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Specs & Templates"
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-[#F8FAFC] shadow-[−24px_0_80px_rgba(0,0,0,0.18)] transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* ── Sticky header ── */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
              {productTitle}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              Specs &amp; Templates
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="mt-1 flex h-9 w-9 flex-none items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ── Scrollable body ── */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">

          {/* 1. Size selector */}
          <SizeSelector value={selectedSize} onChange={onSizeChange} />

          {/* 2. Visual mockup preview */}
          <TemplatePreview selectedSize={selectedSize} />

          {/* 3. Download templates */}
          <TemplateDownloads selectedSize={selectedSize} />

          {/* 4. Design specs */}
          <DesignSpecs selectedSize={selectedSize} />

          {/* 5. Configuration summary card */}
          {selectedSize && (
            <div className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
                Selected Configuration
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <ConfigPill label="Product" value={productTitle} />
                <ConfigPill label="Size" value={selectedSize} highlight />
              </div>
              <p className="mt-3 text-xs leading-5 text-blue-600">
                This size will be applied to your cart and customization when you start designing.
              </p>
            </div>
          )}
        </div>

        {/* ── Sticky footer ── */}
        <div className="border-t border-slate-200 bg-white px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={!selectedSize}
            className={`w-full rounded-2xl py-3.5 text-sm font-semibold transition ${
              selectedSize
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700'
                : 'cursor-not-allowed bg-slate-100 text-slate-400'
            }`}
          >
            {selectedSize ? `Apply Size ${selectedSize} & Close` : 'Select a size to continue'}
          </button>
        </div>
      </aside>
    </>
  );
}

function ConfigPill({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-xl bg-white px-3 py-2.5 shadow-sm">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{label}</p>
      <p className={`mt-0.5 text-sm font-bold ${highlight ? 'text-blue-700' : 'text-slate-800'}`}>{value}</p>
    </div>
  );
}
