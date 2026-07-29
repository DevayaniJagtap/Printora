export type FilterOption = { value: string; label: string };

export type FilterGroup = {
  id: string;
  label: string;
  options: FilterOption[];
};
