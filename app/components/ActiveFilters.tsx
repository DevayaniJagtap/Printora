export type ActiveFilterChip = {
  key: string;
  label: string;
};

type ActiveFiltersProps = {
  chips: ActiveFilterChip[];
  onRemove: (key: string) => void;
  onClear: () => void;
};

export default function ActiveFilters({ chips, onRemove, onClear }: ActiveFiltersProps) {
  if (chips.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={() => onRemove(chip.key)}
          className="rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-[13px] font-semibold text-sky-800 transition hover:border-sky-300 hover:bg-sky-100"
        >
          {chip.label} ×
        </button>
      ))}

      <button
        type="button"
        onClick={onClear}
        className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
      >
        Clear All
      </button>
    </div>
  );
}
