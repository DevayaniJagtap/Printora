'use client';

import { useEffect } from 'react';
import { ChevronDown, Download, X } from 'lucide-react';
import {
  paperStockOptions,
  cornerOptions,
  type PaperStockKey,
  type CornerKey,
} from '../visitingCardsData';

interface VCSpecsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedStock: PaperStockKey | null;
  selectedCorner: CornerKey | null;
  onStockChange: (k: PaperStockKey) => void;
  onCornerChange: (k: CornerKey) => void;
}

type TemplateFmt = 'pdf' | 'svg' | 'ai';
const fmts: { key: TemplateFmt; label: string }[] = [
  { key: 'pdf', label: 'PDF Template' },
  { key: 'svg', label: 'SVG Template' },
  { key: 'ai',  label: 'Adobe Illustrator (.ai)' },
];

function buildSvg(stock: string, corner: string) {
  const isRounded = corner === 'rounded';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1063" height="591" viewBox="0 0 1063 591">
  <title>Printora Visiting Card Template</title>
  <!-- Final: 88.9×50.8 mm @ 300 DPI  |  Stock: ${stock}  |  Corners: ${corner} -->
  <!-- Bleed: +3 mm all sides  |  Safe area: 3 mm from trim edge -->
  <rect width="1063" height="591" fill="#F8FAFC"/>
  <!-- Bleed border -->
  <rect x="0" y="0" width="1063" height="591" fill="none" stroke="#E2E8F0" stroke-width="2"/>
  <!-- Trim line -->
  <rect x="36" y="36" width="991" height="519" rx="${isRounded ? 18 : 0}" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="10 6"/>
  <!-- Safe area -->
  <rect x="72" y="72" width="919" height="447" rx="${isRounded ? 14 : 0}" fill="none" stroke="#10B981" stroke-width="1.5" stroke-dasharray="6 4"/>
  <!-- Labels -->
  <text x="531" y="310" text-anchor="middle" font-size="28" font-family="system-ui" fill="#94A3B8">Your design here</text>
  <text x="531" y="348" text-anchor="middle" font-size="16" font-family="system-ui" fill="#CBD5E1">${stock} · ${corner} corners · 300 DPI</text>
  <text x="12" y="20" font-size="11" font-family="system-ui" fill="#3B82F6">Bleed</text>
  <text x="42" y="30" font-size="11" font-family="system-ui" fill="#3B82F6">Trim</text>
  <text x="78" y="68" font-size="11" font-family="system-ui" fill="#10B981">Safe area</text>
</svg>`;
}

function triggerDownload(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
}

export default function VCSpecsDrawer({
  isOpen, onClose,
  selectedStock, selectedCorner,
  onStockChange, onCornerChange,
}: VCSpecsDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [isOpen, onClose]);

  const ready = selectedStock && selectedCorner;
  const stockLabel  = paperStockOptions.find(s => s.key === selectedStock)?.label  ?? '';
  const cornerLabel = cornerOptions.find(c => c.key === selectedCorner)?.label ?? '';

  const handleDownload = (fmt: TemplateFmt) => {
    if (!ready) return;
    const slug = `${selectedStock}-${selectedCorner}`;
    if (fmt === 'svg') {
      triggerDownload(new Blob([buildSvg(stockLabel, cornerLabel)], { type: 'image/svg+xml' }), `printora-vc-template-${slug}.svg`);
    } else {
      const txt = `Printora Visiting Card Template\nStock: ${stockLabel}\nCorners: ${cornerLabel}\nFinal: 88.9 × 50.8 mm\nBleed: +3 mm all sides\nSafe area: 3 mm inside trim\nResolution: 300 DPI min\nFormats: PDF, PNG, JPG, SVG, AI\nMax file size: 50 MB`;
      triggerDownload(new Blob([txt], { type: 'application/octet-stream' }), `printora-vc-template-${slug}.${fmt}`);
    }
  };

  return (
    <>
      <div aria-hidden="true" onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />

      <aside role="dialog" aria-modal="true" aria-label="Specs & Templates"
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-[420px] flex-col bg-[#F8FAFC] shadow-[-24px_0_80px_rgba(0,0,0,0.14)] transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">Printora Visiting Cards</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">Specs &amp; Templates</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close"
            className="mt-1 flex h-9 w-9 flex-none items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {/* Info banner */}
          {!ready && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Select all options to see design specs and generate a template.
            </div>
          )}

          {/* Paper stock */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Paper Stock</label>
            <div className="relative">
              <select value={selectedStock ?? ''} onChange={e => onStockChange(e.target.value as PaperStockKey)}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-medium text-slate-800 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                <option value="" disabled>— Choose paper stock —</option>
                {paperStockOptions.map(s => <option key={s.key} value={s.key}>{s.label}{s.surcharge ? ` (+₹${s.surcharge})` : ''}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          {/* Corners */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Corners</label>
            <div className="relative">
              <select value={selectedCorner ?? ''} onChange={e => onCornerChange(e.target.value as CornerKey)}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-medium text-slate-800 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                <option value="" disabled>— Choose corners —</option>
                {cornerOptions.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          {/* Downloads */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Download Templates</p>
            <div className="space-y-2">
              {fmts.map(({ key, label }) => (
                <button key={key} type="button" disabled={!ready} onClick={() => handleDownload(key)}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition ${ready ? 'border-blue-200 bg-white text-blue-800 hover:border-blue-400 hover:bg-blue-50' : 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400'}`}>
                  <Download className={`h-4 w-4 flex-none ${ready ? 'text-blue-600' : 'text-slate-300'}`} />
                  <span className="flex-1 text-left">{label}</span>
                  {!ready && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-400">Select options first</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Specs */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Print Specifications</p>
            <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {[
                { label: 'Final dimensions',  value: '88.9 × 50.8 mm (3.5 × 2 in)' },
                { label: 'Bleed area',        value: '+3 mm all sides'               },
                { label: 'Safe area',         value: '3 mm inside trim edge'         },
                { label: 'Resolution',        value: '300 DPI minimum'               },
                { label: 'Accepted formats',  value: 'PDF, PNG, JPG, SVG, AI'        },
                { label: 'Max file size',     value: '50 MB'                         },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="font-medium text-slate-500">{label}</span>
                  <span className="text-right font-semibold text-slate-800">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Config summary */}
          {ready && (
            <div className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">Selected Configuration</p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                {[{ l: 'Stock', v: stockLabel }, { l: 'Corners', v: cornerLabel }].map(({ l, v }) => (
                  <div key={l} className="rounded-xl bg-white px-3 py-2.5 shadow-sm">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{l}</p>
                    <p className="mt-0.5 text-sm font-bold text-blue-700">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 bg-white px-6 py-4">
          <button type="button" onClick={onClose} disabled={!ready}
            className={`w-full rounded-2xl py-3.5 text-sm font-semibold transition ${ready ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700' : 'cursor-not-allowed bg-slate-100 text-slate-400'}`}>
            {ready ? 'Apply & Close' : 'Select options to continue'}
          </button>
        </div>
      </aside>
    </>
  );
}
