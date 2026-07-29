'use client';

import { apparelTemplates, designSpecs, type SizeKey } from './apparelTemplates';

interface DesignSpecsProps {
  selectedSize: SizeKey | null;
}

export default function DesignSpecs({ selectedSize }: DesignSpecsProps) {
  const template = selectedSize ? apparelTemplates[selectedSize] : null;

  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        Design Specifications
      </p>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <SpecRow
          label="Printable Area"
          value={
            template ? (
              <span>
                <span className="font-semibold text-slate-900">{template.printArea}</span>
                <span className="ml-1 text-slate-400 text-xs">
                  ({template.printWidth}″ × {template.printHeight}″)
                </span>
              </span>
            ) : (
              <span className="text-slate-300 italic">Select a size</span>
            )
          }
          first
        />
        <SpecRow
          label="Recommended Resolution"
          value={<span className="font-semibold text-slate-900">{designSpecs.resolution}</span>}
        />
        <SpecRow
          label="Accepted Formats"
          value={
            <div className="flex flex-wrap gap-1.5">
              {designSpecs.acceptedFormats.map((fmt) => (
                <span
                  key={fmt}
                  className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600"
                >
                  {fmt}
                </span>
              ))}
            </div>
          }
        />
        <SpecRow
          label="Maximum File Size"
          value={<span className="font-semibold text-slate-900">{designSpecs.maxFileSize}</span>}
          last
        />
      </div>
    </div>
  );
}

function SpecRow({
  label,
  value,
  first = false,
  last = false,
}: {
  label: string;
  value: React.ReactNode;
  first?: boolean;
  last?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-1.5 px-4 py-3.5 sm:flex-row sm:items-start sm:gap-4 ${
        !last ? 'border-b border-slate-100' : ''
      } ${first ? '' : ''}`}
    >
      <dt className="w-full text-xs font-semibold text-slate-500 sm:w-40 sm:flex-none sm:pt-0.5">
        {label}
      </dt>
      <dd className="flex-1 text-sm text-slate-700">{value}</dd>
    </div>
  );
}
