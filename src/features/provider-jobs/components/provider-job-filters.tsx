"use client";

export type ProviderJobFilter = "ALL" | "REQUESTS" | "ACTIVE" | "COMPLETED";

type FilterCounts = Record<ProviderJobFilter, number>;

type Props = {
  activeFilter: ProviderJobFilter;
  counts: FilterCounts;
  onFilterChange: (filter: ProviderJobFilter) => void;
};

const filters: {
  value: ProviderJobFilter;
  label: string;
}[] = [
  { value: "ALL", label: "All jobs" },
  { value: "REQUESTS", label: "Requests" },
  { value: "ACTIVE", label: "Active" },
  { value: "COMPLETED", label: "Completed" },
];

export default function ProviderJobFilters({
  activeFilter,
  counts,
  onFilterChange,
}: Props) {
  return (
    <nav aria-label="Filter jobs" className="mt-4 grid grid-cols-4 gap-1.5">
      {filters.map((filter) => {
        const active = activeFilter === filter.value;
        const count = counts[filter.value];

        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => onFilterChange(filter.value)}
            aria-pressed={active}
            className={`flex h-[37px] min-w-0 items-center justify-center gap-1 rounded-xl border px-1 text-[10px] font-semibold transition ${
              active
                ? "border-[#376B52] bg-[#153D2E] text-[#D5E8D9] shadow-inner shadow-black/10"
                : "border-[#194436] bg-[#08251D] text-[#91AA9C] hover:border-[#326149] hover:text-[#C5D9CB]"
            }`}
          >
            <span className="whitespace-nowrap">{filter.label}</span>

            {filter.value === "REQUESTS" && count > 0 && (
              <span
                className={`flex h-[16px] min-w-[16px] shrink-0 items-center justify-center rounded-full px-1 text-[9px] ${
                  active
                    ? "bg-[#315C45] text-[#E0EEE2]"
                    : "bg-[#1B4032] text-[#A9CDB8]"
                }`}
              >
                {count > 99 ? "99+" : count}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
