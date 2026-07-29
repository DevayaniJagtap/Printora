'use client';

import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { productConfig, specifications } from '../embroideredLaptopBagData';

interface ELBSpecsDrawerProps {
  isOpen:  boolean;
  onClose: () => void;
}

type TemplateFormat = 'pdf' | 'svg' | 'ai';

const templateFormats: { key: TemplateFormat; label: string }[] = [
  { key: 'pdf', label: 'PDF Template'            },
  { key: 'svg', label: 'SVG Template'            },
  { key: 'ai',  label: 'Adobe Illustrator (.ai)' },
];

// ── SVG template ─────────────────────────────────────────────────
// All values read from productConfig — no hardcoded material, dimensions or stitch counts.
function buildELBSvgTemplate(): string {
  const cfg = productConfig;
  const dims = `H ${cfg.dimensions.height} × W ${cfg.dimensions.width} × D ${cfg.dimensions.depth}`;
  const subtitle = `${cfg.material} · ${cfg.laptopCompatibility} · ${dims}`;
  const dimensionsLine = `Bag: ${dims}  ·  ${cfg.brandingMethod}: ${cfg.stitchCount}`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="960" height="720" viewBox="0 0 960 720">
  <title>Printora Embroidered Laptop Bag Template</title>
  <rect width="960" height="720" fill="#EFF6FF"/>
  <rect x="40" y="40" width="880" height="640" fill="none" stroke="#2563EB" stroke-width="2"
        stroke-dasharray="18 9" opacity="0.4"/>

  <text x="480" y="96" text-anchor="middle" font-size="34" font-family="system-ui"
        fill="#1E293B" font-weight="bold">
    Printora – Embroidered Laptop Bag Template
  </text>
  <text x="480" y="140" text-anchor="middle" font-size="18" font-family="system-ui"
        fill="#475569" opacity="0.8">
    ${subtitle}
  </text>

  <!-- Bag outline -->
  <rect x="280" y="180" width="400" height="360" rx="20"
        fill="#DBEAFE" stroke="#93C5FD" stroke-width="2"/>

  <!-- Embroidery zone (front panel centre) -->
  <rect x="340" y="240" width="280" height="180" rx="12"
        fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="10 5"/>
  <text x="480" y="330" text-anchor="middle" font-size="16" font-family="system-ui"
        fill="#2563EB" font-weight="600">
    ${cfg.brandingMethod} Zone
  </text>
  <text x="480" y="358" text-anchor="middle" font-size="13" font-family="system-ui"
        fill="#64748B">
    ${cfg.embroideryZone}
  </text>
  <text x="480" y="400" text-anchor="middle" font-size="13" font-family="system-ui"
        fill="#64748B" opacity="0.7">
    ${cfg.brandingZone}
  </text>

  <!-- Dimensions -->
  <text x="480" y="600" text-anchor="middle" font-size="15" font-family="system-ui"
        fill="#475569" opacity="0.7">
    ${dimensionsLine}
  </text>
  <text x="480" y="630" text-anchor="middle" font-size="14" font-family="system-ui"
        fill="#64748B" opacity="0.6">
    Accepted: PDF · AI · EPS · SVG · PNG (300 DPI min)
  </text>
  <text x="480" y="665" text-anchor="middle" font-size="13" font-family="system-ui"
        fill="#94A3B8" opacity="0.7">
    © Printora – Template for artwork placement only. Not to scale.
  </text>
</svg>`;
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a   = document.createElement('a');
  a.href     = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function ELBSpecsDrawer({ isOpen, onClose }: ELBSpecsDrawerProps) {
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

  const handleDownload = (format: TemplateFormat) => {
    const cfg = productConfig;
    if (format === 'svg') {
      triggerDownload(
        new Blob([buildELBSvgTemplate()], { type: 'image/svg+xml' }),
        'printora-embroidered-laptop-bag-template.svg',
      );
    } else {
      // All values read from productConfig — no hardcoded specs
      const content = [
        'Printora – Embroidered Laptop Bag Template',
        `Format: ${format.toUpperCase()}`,
        'Product: Embroidered Laptop Bag',
        `Material: ${cfg.material}`,
        `Dimensions: H ${cfg.dimensions.height} × W ${cfg.dimensions.width} × D ${cfg.dimensions.depth}`,
        `Laptop Sleeve: ${cfg.laptopCompatibility} (${cfg.laptopSleeveDimensions})`,
        `${cfg.brandingMethod} Zone: ${cfg.embroideryZone} (${cfg.brandingZone})`,
        `Stitch Count: ${cfg.stitchCount}`,
        'Accepted Formats: PDF, AI, EPS, SVG, PNG (300 DPI min)',
        '',
        `Place all artwork within the ${cfg.brandingMethod.toLowerCase()} zone boundary.`,
        'Minimum thread width: 1.5 mm for legible fine detail.',
      ].join('\n');
      triggerDownload(
        new Blob([content], { type: 'application/octet-stream' }),
        `printora-embroidered-laptop-bag-template.${format}`,
      );
    }
  };

  // ── Embroidery spec rows — read from productConfig ────────────
  const embroiderySpecRows = [
    { label: 'Embroidery Zone',  value: productConfig.embroideryZone          },
    { label: 'Placement',        value: productConfig.brandingZone             },
    { label: 'Stitch Count',     value: productConfig.stitchCount              },
    { label: 'Thread Colours',   value: 'Up to 6 colours per logo'            },
    { label: 'Min Thread Width', value: '1.5 mm (fine detail)'                },
    { label: 'Accepted Formats', value: 'PDF, AI, EPS, SVG, PNG'              },
    { label: 'Resolution',       value: '300 DPI minimum'                     },
  ];

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Specs & Templates"
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-[440px] flex-col bg-[#F8FAFC] shadow-[-24px_0_80px_rgba(0,0,0,0.14)] transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
              Embroidered Laptop Bags
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              Specs &amp; Templates
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="mt-1 flex h-9 w-9 flex-none items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">

          <div className="rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
            Download artwork templates below. Files must be 300 DPI minimum with vector outlines for embroidery digitisation.
          </div>

          {/* Downloads */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Download Templates
            </p>
            <div className="space-y-2">
              {templateFormats.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleDownload(key)}
                  className="flex w-full items-center gap-3 rounded-2xl border border-blue-200 bg-white px-4 py-3 text-sm font-medium text-blue-800 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <Download className="h-4 w-4 flex-none text-blue-600" />
                  <span className="flex-1 text-left">{label}</span>
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-700 uppercase tracking-wide">
                    Free
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Embroidery specs */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Embroidery Specifications
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
              {embroiderySpecRows.map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="font-medium text-slate-500">{label}</span>
                  <span className="font-semibold text-slate-800 text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Product specs */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Product Specifications
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
              {specifications.map(({ label, value }) => (
                <div key={label} className="flex items-start justify-between gap-4 px-4 py-3 text-sm">
                  <span className="font-medium text-slate-500 flex-none">{label}</span>
                  <span className="font-semibold text-slate-800 text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* SVG preview */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Template Preview
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#EFF6FF]">
              <div className="p-4" dangerouslySetInnerHTML={{ __html: buildELBSvgTemplate() }} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 bg-white px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </aside>
    </>
  );
}
