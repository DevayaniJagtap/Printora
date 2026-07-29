'use client';

import { Download } from 'lucide-react';
import { apparelTemplates, type SizeKey } from './apparelTemplates';

interface TemplateDownloadsProps {
  selectedSize: SizeKey | null;
}

type TemplateFormat = 'svg' | 'pdf' | 'ai';

const templateFormats: { key: TemplateFormat; label: string; ext: string; mimeType: string }[] = [
  { key: 'pdf', label: 'PDF Template', ext: 'pdf', mimeType: 'application/pdf' },
  { key: 'svg', label: 'SVG Template', ext: 'svg', mimeType: 'image/svg+xml' },
  { key: 'ai',  label: 'Adobe Illustrator (.ai) Template', ext: 'ai', mimeType: 'application/postscript' },
];

function buildSvgTemplate(size: SizeKey): string {
  const t = apparelTemplates[size];
  const pxW = t.printWidth * 96;
  const pxH = t.printHeight * 96;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${pxW}" height="${pxH}" viewBox="0 0 ${pxW} ${pxH}">
  <title>Printora Polo T-Shirt Template – Size ${size}</title>
  <!-- Print area: ${t.printArea} at 300 DPI -->
  <rect x="0" y="0" width="${pxW}" height="${pxH}" fill="none" stroke="#3B82F6" stroke-width="4" stroke-dasharray="20 10"/>
  <text x="${pxW / 2}" y="60" text-anchor="middle" font-size="40" font-family="system-ui" fill="#1D4ED8" font-weight="bold">
    Size ${size} — Print Template
  </text>
  <text x="${pxW / 2}" y="110" text-anchor="middle" font-size="28" font-family="system-ui" fill="#64748B">
    Printable Area: ${t.printArea}
  </text>
  <text x="${pxW / 2}" y="155" text-anchor="middle" font-size="22" font-family="system-ui" fill="#94A3B8">
    300 DPI • Place artwork within the blue border
  </text>
  <rect x="40" y="180" width="${pxW - 80}" height="${pxH - 220}" fill="#EFF6FF" stroke="#93C5FD" stroke-width="2" rx="12"/>
  <text x="${pxW / 2}" y="${180 + (pxH - 220) / 2}" text-anchor="middle" font-size="24" font-family="system-ui" fill="#93C5FD">
    Your Artwork Here
  </text>
</svg>`;
}

function buildPlaceholderText(size: SizeKey, format: 'pdf' | 'ai'): string {
  const t = apparelTemplates[size];
  return `Printora – Polo T-Shirt ${format.toUpperCase()} Template
Size: ${size}
Printable Area: ${t.printArea}
Recommended Resolution: 300 DPI
Accepted Formats: PNG, JPG, SVG, PDF, AI
Maximum File Size: 50 MB

This is a placeholder ${format.toUpperCase()} template.
Open in your design tool and place artwork within the printable area guidelines.
`;
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function TemplateDownloads({ selectedSize }: TemplateDownloadsProps) {
  const handleDownload = (format: TemplateFormat) => {
    if (!selectedSize) return;
    const size = selectedSize;

    if (format === 'svg') {
      const content = buildSvgTemplate(size);
      triggerDownload(new Blob([content], { type: 'image/svg+xml' }), `printora-polo-template-${size}.svg`);
    } else if (format === 'pdf') {
      const content = buildPlaceholderText(size, 'pdf');
      triggerDownload(new Blob([content], { type: 'application/octet-stream' }), `printora-polo-template-${size}.pdf`);
    } else {
      const content = buildPlaceholderText(size, 'ai');
      triggerDownload(new Blob([content], { type: 'application/octet-stream' }), `printora-polo-template-${size}.ai`);
    }
  };

  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        Download Templates
      </p>
      <div className="space-y-2">
        {templateFormats.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            disabled={!selectedSize}
            onClick={() => handleDownload(key)}
            className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition ${
              selectedSize
                ? 'border-blue-200 bg-white text-blue-800 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-900'
                : 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400'
            }`}
          >
            <Download className={`h-4 w-4 flex-none ${selectedSize ? 'text-blue-600' : 'text-slate-300'}`} />
            <span className="flex-1 text-left">{label}</span>
            {!selectedSize && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-400">
                Select size first
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
