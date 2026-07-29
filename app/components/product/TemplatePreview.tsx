'use client';

import type { SizeKey } from './apparelTemplates';

interface TemplatePreviewProps {
  selectedSize: SizeKey | null;
}

// Print area as % of shirt body SVG dimensions (body runs ~x:108-272, y:155-272 in a 380×300 viewBox)
const printAreaBySize: Record<SizeKey, { x: number; y: number; w: number; h: number }> = {
  S:    { x: 142, y: 168, w: 96,  h: 72  },
  M:    { x: 138, y: 165, w: 104, h: 78  },
  L:    { x: 134, y: 162, w: 112, h: 84  },
  XL:   { x: 130, y: 159, w: 120, h: 90  },
  '2XL':{ x: 126, y: 156, w: 128, h: 96  },
};

export default function TemplatePreview({ selectedSize }: TemplatePreviewProps) {
  const area = selectedSize ? printAreaBySize[selectedSize] : null;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          Mockup Preview
        </span>
        {selectedSize && (
          <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-bold text-white">
            Size {selectedSize}
          </span>
        )}
      </div>

      <div className="flex items-center justify-center py-6">
        <svg
          viewBox="0 0 380 300"
          className="w-full max-w-xs"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Polo shirt template preview"
        >
          {/* Shirt body */}
          <path
            d="M108 155 L108 272 L272 272 L272 155 L240 62 Q220 82 190 82 Q160 82 140 62 Z"
            fill="#EFF6FF"
            stroke="#93C5FD"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Left sleeve */}
          <path
            d="M140 62 L75 90 L62 148 L108 155"
            fill="#DBEAFE"
            stroke="#93C5FD"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Right sleeve */}
          <path
            d="M240 62 L305 90 L318 148 L272 155"
            fill="#DBEAFE"
            stroke="#93C5FD"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Collar */}
          <path d="M155 62 Q190 94 225 62" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="1.8" />

          {/* Print area overlay */}
          {area && (
            <g>
              <rect
                x={area.x}
                y={area.y}
                width={area.w}
                height={area.h}
                rx="4"
                fill="rgba(59,130,246,0.12)"
                stroke="#3B82F6"
                strokeWidth="1.5"
                strokeDasharray="6 3"
              />
              {/* Corner marks */}
              {[
                [area.x, area.y],
                [area.x + area.w, area.y],
                [area.x, area.y + area.h],
                [area.x + area.w, area.y + area.h],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="3" fill="#3B82F6" />
              ))}
              {/* Center label */}
              <text
                x={area.x + area.w / 2}
                y={area.y + area.h / 2 - 6}
                textAnchor="middle"
                fontSize="10"
                fill="#1D4ED8"
                fontFamily="system-ui, sans-serif"
                fontWeight="700"
              >
                Print Area
              </text>
              <text
                x={area.x + area.w / 2}
                y={area.y + area.h / 2 + 8}
                textAnchor="middle"
                fontSize="9"
                fill="#3B82F6"
                fontFamily="system-ui, sans-serif"
              >
                {selectedSize === 'S' && '10 × 12 in'}
                {selectedSize === 'M' && '11 × 13 in'}
                {selectedSize === 'L' && '12 × 14 in'}
                {selectedSize === 'XL' && '13 × 15 in'}
                {selectedSize === '2XL' && '14 × 16 in'}
              </text>
            </g>
          )}

          {/* Placeholder when no size selected */}
          {!area && (
            <text
              x="190"
              y="210"
              textAnchor="middle"
              fontSize="11"
              fill="#94A3B8"
              fontFamily="system-ui, sans-serif"
            >
              Select a size to preview print area
            </text>
          )}
        </svg>
      </div>
    </div>
  );
}
