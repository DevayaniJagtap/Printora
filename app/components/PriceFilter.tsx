import type { PriceRange } from '../(customer)/dashboard/productsData';

type PriceFilterProps = {
  options: PriceRange[];
  selected: PriceRange[];
  onToggle: (value: PriceRange) => void;
};

export default function PriceFilter({ options, selected, onToggle }: PriceFilterProps) {
  return (
    <section className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Price Range</h3>
      <div className="mt-4 space-y-3">
        {options.map((option) => (
          <label key={option} className="flex items-center gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => onToggle(option)}
              className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
