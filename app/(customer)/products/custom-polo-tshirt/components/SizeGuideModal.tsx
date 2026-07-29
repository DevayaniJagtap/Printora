'use client';

import { X } from 'lucide-react';
import { useEffect } from 'react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sizes = ['S', 'M', 'L', 'XL', '2XL'];

const sizeRows = [
  {
    label: 'Size (in/cm)',
    values: ['36/91.4', '38/96.5', '40/101.6', '42/106.7', '44/111.8'],
  },
  {
    label: 'Full Chest (in/cm)',
    values: ['38/96.5', '40/101.6', '42/106.7', '44/111.8', '46/116.8'],
  },
  {
    label: 'Length (in/cm)',
    values: ['26/66', '27/68.6', '28/71.1', '29/73.7', '30/76.2'],
  },
  {
    label: 'Across Shoulder (in/cm)',
    values: ['15.75/40', '17.1/43.4', '17.7/45', '18.9/48', '19.3/49'],
  },
  {
    label: 'Sleeve Length (in/cm)',
    values: ['8.3/21.1', '8.3/21.1', '8.3/21.1', '8.7/22.1', '9.1/23.1'],
  },
  {
    label: 'Tolerance',
    values: ['(+/-) 5%', '(+/-) 5%', '(+/-) 5%', '(+/-) 5%', '(+/-) 5%'],
    isMuted: true,
  },
];

export default function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-[0_32px_80px_rgba(0,0,0,0.18)]">
        {/* Sticky header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">Size Guide</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-700"
            aria-label="Close size guide"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {/* Garment illustration */}
          <div className="mb-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              How We Measure
            </p>
            <div className="flex justify-center rounded-2xl bg-slate-50 py-6">
              <GarmentIllustration />
            </div>
          </div>

          {/* Size table */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Size Chart
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[480px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Measurement
                    </th>
                    {sizes.map((size) => (
                      <th
                        key={size}
                        className="px-4 py-3 text-center text-sm font-bold text-blue-700"
                      >
                        {size}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sizeRows.map((row, idx) => (
                    <tr
                      key={row.label}
                      className={`border-b border-slate-100 last:border-b-0 transition-colors hover:bg-blue-50/50 ${
                        idx % 2 === 1 ? 'bg-slate-50/40' : 'bg-white'
                      }`}
                    >
                      <td
                        className={`px-4 py-3 font-medium ${
                          row.isMuted ? 'text-slate-400' : 'text-slate-700'
                        }`}
                      >
                        {row.label}
                      </td>
                      {row.values.map((val, i) => (
                        <td
                          key={i}
                          className={`px-4 py-3 text-center ${
                            row.isMuted ? 'text-slate-400' : 'text-slate-600'
                          }`}
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-400">
              All measurements are approximate. Tolerance: (+/-) 5%. For the best fit, compare your
              chest measurement against the Full Chest row.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function GarmentIllustration() {
  return (
    <svg
      viewBox="0 0 380 300"
      className="w-full max-w-xs sm:max-w-sm"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Garment measurement diagram"
    >
      {/* ── Polo shirt silhouette ── */}
      {/* Left sleeve */}
      <path
        d="M140 62 L75 90 L62 148 L108 155 L108 170"
        fill="#DBEAFE"
        stroke="#93C5FD"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Right sleeve */}
      <path
        d="M240 62 L305 90 L318 148 L272 155 L272 170"
        fill="#DBEAFE"
        stroke="#93C5FD"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Body */}
      <path
        d="M108 155 L108 272 L272 272 L272 155 L240 62 Q220 82 190 82 Q160 82 140 62 Z"
        fill="#EFF6FF"
        stroke="#93C5FD"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Collar */}
      <path
        d="M155 62 Q190 94 225 62"
        fill="#DBEAFE"
        stroke="#93C5FD"
        strokeWidth="1.8"
      />

      {/* ── Across Shoulder ── */}
      <line x1="75" y1="90" x2="305" y2="90" stroke="#3B82F6" strokeWidth="1.4" strokeDasharray="5 3" />
      <line x1="75" y1="84" x2="75" y2="96" stroke="#3B82F6" strokeWidth="1.4" />
      <line x1="305" y1="84" x2="305" y2="96" stroke="#3B82F6" strokeWidth="1.4" />
      <text x="190" y="83" textAnchor="middle" fontSize="10.5" fill="#1D4ED8" fontFamily="system-ui, sans-serif" fontWeight="700">
        Across Shoulder
      </text>

      {/* ── Sleeve Length ── */}
      <line x1="140" y1="62" x2="62" y2="148" stroke="#10B981" strokeWidth="1.4" strokeDasharray="5 3" />
      <circle cx="140" cy="62" r="2.5" fill="#10B981" />
      <circle cx="62" cy="148" r="2.5" fill="#10B981" />
      <text
        x="75"
        y="96"
        textAnchor="middle"
        fontSize="10"
        fill="#047857"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        transform="rotate(-46 75 96)"
      >
        Sleeve Length
      </text>

      {/* ── Full Chest ── */}
      <line x1="112" y1="188" x2="268" y2="188" stroke="#F59E0B" strokeWidth="1.4" strokeDasharray="5 3" />
      <line x1="112" y1="182" x2="112" y2="194" stroke="#F59E0B" strokeWidth="1.4" />
      <line x1="268" y1="182" x2="268" y2="194" stroke="#F59E0B" strokeWidth="1.4" />
      <text x="190" y="207" textAnchor="middle" fontSize="10.5" fill="#B45309" fontFamily="system-ui, sans-serif" fontWeight="700">
        Full Chest
      </text>

      {/* ── Length ── */}
      <line x1="330" y1="62" x2="330" y2="272" stroke="#8B5CF6" strokeWidth="1.4" strokeDasharray="5 3" />
      <line x1="324" y1="62" x2="336" y2="62" stroke="#8B5CF6" strokeWidth="1.4" />
      <line x1="324" y1="272" x2="336" y2="272" stroke="#8B5CF6" strokeWidth="1.4" />
      <text
        x="349"
        y="167"
        textAnchor="middle"
        fontSize="10.5"
        fill="#6D28D9"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        transform="rotate(90 349 167)"
      >
        Length
      </text>

      {/* Legend dots */}
      <circle cx="20" cy="260" r="4" fill="#3B82F6" />
      <text x="29" y="264" fontSize="9" fill="#475569" fontFamily="system-ui, sans-serif">Shoulder</text>
      <circle cx="20" cy="275" r="4" fill="#F59E0B" />
      <text x="29" y="279" fontSize="9" fill="#475569" fontFamily="system-ui, sans-serif">Chest</text>
      <circle cx="90" cy="260" r="4" fill="#10B981" />
      <text x="99" y="264" fontSize="9" fill="#475569" fontFamily="system-ui, sans-serif">Sleeve</text>
      <circle cx="90" cy="275" r="4" fill="#8B5CF6" />
      <text x="99" y="279" fontSize="9" fill="#475569" fontFamily="system-ui, sans-serif">Length</text>
    </svg>
  );
}
