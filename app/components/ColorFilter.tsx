export type ColorOption = { name: string; value: string };

type ColorFilterProps = {
  options: ColorOption[];
  selected: string[];
  onToggle: (value: string) => void;
};

export default function ColorFilter({ options, selected, onToggle }: ColorFilterProps) {
  if (options.length === 0) return null;

  return (
    <section className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Color</h3>
      <div className="mt-4 space-y-3">
        {options.map((option) => (
          <label key={option.name} className="flex items-center gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={selected.includes(option.name)}
              onChange={() => onToggle(option.name)}
              className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
            />
            <span
              className="inline-flex h-5 w-5 rounded-full border border-slate-300"
              style={{ backgroundColor: option.value }}
            />
            <span>{option.name}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
