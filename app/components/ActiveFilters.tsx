type ActiveFiltersProps = {
  filters: string[];
  onRemove: (value: string) => void;
  onClear: () => void;
};

export default function ActiveFilters({ filters, onRemove, onClear }: ActiveFiltersProps) {
  if (filters.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          onClick={() => onRemove(filter)}
          className="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-800 transition hover:border-sky-300 hover:bg-sky-100"
        >
          {filter} ×
        </button>
      ))}

      <button
        type="button"
        onClick={onClear}
        className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
      >
        Clear All Filters
      </button>
    </div>
  );
}
