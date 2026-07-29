'use client';

import { ChevronDown } from 'lucide-react';
import type { SizeKey } from './apparelTemplates';

interface SizeSelectorProps {
  value: SizeKey | null;
  onChange: (size: SizeKey) => void;
}

const sizes: SizeKey[] = ['S', 'M', 'L', 'XL', '2XL'];

export default function SizeSelector({ value, onChange }: SizeSelectorProps) {
  return (
    <div className="relative">
      <label
        htmlFor="specs-size-select"
        className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-500"
      >
        Select Size
      </label>
      <div className="relative">
        <select
          id="specs-size-select"
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value as SizeKey)}
          className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-medium text-slate-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="" disabled>
            — Choose a size —
          </option>
          {sizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      </div>
      {!value && (
        <p className="mt-2 text-xs text-amber-600">
          Select a size to unlock templates and specs.
        </p>
      )}
    </div>
  );
}
