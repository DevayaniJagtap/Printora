'use client';

import { X } from 'lucide-react';
import type { FilterDefinition, ActiveFilters } from '@/types/category-page';
import FilterGroup from './FilterGroup';

interface Props {
  groups: FilterDefinition[];
  active: ActiveFilters;
  resultCount: number;
  onToggle: (key: string, value: string) => void;
  onClear: () => void;
}

function labelFor(groups: FilterDefinition[], key: string, val: string) {
  const group = groups.find((g) => g.key === key);
  return group?.options.find((o) => o.value === val)?.label ?? val;
}

export default function DynamicFilters({ groups, active, resultCount, onToggle, onClear }: Props) {
  const chips = Object.entries(active).flatMap(([key, vals]) =>
    vals.map((val) => ({ key, val, label: labelFor(groups, key, val) }))
  );

  return (
    <aside className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-[15px] font-semibold text-slate-900">
          Filters
          {resultCount > 0 && (
            <span className="ml-2 rounded-full bg-blue-100 px-2 py-0.5 text-[12px] font-bold text-blue-700">
              {resultCount} results
            </span>
          )}
        </span>
        {chips.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-[14px] text-rose-600 transition hover:text-rose-800"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Active chips */}
      {chips.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {chips.map(({ key, val, label }) => (
            <button
              key={`${key}-${val}`}
              type="button"
              onClick={() => onToggle(key, val)}
              className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-1 text-[13px] font-semibold text-blue-800 transition hover:bg-blue-200"
            >
              {label}
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>
      )}

      {/* Filter groups */}
      <div className="space-y-1">
        {groups.map((group) => (
          <FilterGroup
            key={group.id}
            group={group}
            active={active}
            onToggle={onToggle}
          />
        ))}
      </div>
    </aside>
  );
}
