'use client';

import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import Image from 'next/image';
import { cornerOptions, paperStockOptions, type CornerKey, type PaperStockKey } from '../visitingCardsData';

interface VCProductOptionsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedStock: PaperStockKey | null;
  selectedCorner: CornerKey | null;
  onStockChange: (k: PaperStockKey) => void;
  onCornerChange: (k: CornerKey) => void;
}

export default function VCProductOptionsDrawer({
  isOpen, onClose,
  selectedStock, selectedCorner,
  onStockChange, onCornerChange,
}: VCProductOptionsDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [isOpen, onClose]);

  return (
    <>
      <div aria-hidden="true" onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />

      <aside role="dialog" aria-modal="true" aria-label="Product Options"
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-[480px] flex-col bg-[#F8FAFC] shadow-[-24px_0_80px_rgba(0,0,0,0.14)] transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Product Options</h2>
          <button type="button" onClick={onClose} aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">

          {/* Paper stock */}
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-slate-700">Paper Stock Options</p>
            <div className="space-y-3">
              {paperStockOptions.map((stock) => {
                const isActive = stock.key === selectedStock;
                return (
                  <button key={stock.key} type="button" onClick={() => onStockChange(stock.key)}
                    className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${isActive ? 'border-blue-500 bg-blue-50' : 'border-slate-200 bg-white hover:border-blue-300'}`}>
                    <div className="relative h-16 w-24 flex-none overflow-hidden rounded-xl bg-slate-100">
                      <Image src={stock.imageUrl} alt={stock.label} fill sizes="96px" className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900">{stock.label}</span>
                        {stock.badge && (
                          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">{stock.badge}</span>
                        )}
                        {stock.surcharge > 0 && (
                          <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">+₹{stock.surcharge}</span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-5 text-slate-500">{stock.description}</p>
                    </div>
                    {isActive && (
                      <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-blue-600">
                        <Check className="h-3.5 w-3.5 text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Corners */}
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-slate-700">Corner Options</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {cornerOptions.map((corner) => {
                const isActive = corner.key === selectedCorner;
                return (
                  <button key={corner.key} type="button" onClick={() => onCornerChange(corner.key)}
                    className={`relative flex flex-col overflow-hidden rounded-2xl border text-left transition ${isActive ? 'border-blue-500 bg-blue-50' : 'border-slate-200 bg-white hover:border-blue-300'}`}>
                    <div className="relative h-32 w-full overflow-hidden bg-slate-100">
                      <Image src={corner.imageUrl} alt={corner.label} fill sizes="200px" className="object-cover" />
                      {/* Corner visual overlay */}
                      <div className={`absolute bottom-2 right-2 h-10 w-16 border-2 border-blue-400 bg-white/80 ${corner.key === 'rounded' ? 'rounded-xl' : 'rounded-sm'}`} />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-900">{corner.label}</span>
                        {isActive && (
                          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600">
                            <Check className="h-3 w-3 text-white" />
                          </div>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-5 text-slate-500">{corner.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 bg-white px-6 py-4">
          <button type="button" onClick={onClose}
            className="w-full rounded-2xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">
            Apply Options
          </button>
        </div>
      </aside>
    </>
  );
}
