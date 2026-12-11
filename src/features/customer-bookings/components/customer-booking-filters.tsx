"use client";

export type CustomerBookingFilter =
  | "All"
  | "Awaiting Quote"
  | "Quoted"
  | "In Progress"
  | "Completed"
  | "Cancelled";

type Props = {
  active: CustomerBookingFilter;
  onChange: (nextFilter: CustomerBookingFilter) => void;
};

const filters: CustomerBookingFilter[] = [
  "All",
  "Awaiting Quote",
  "Quoted",
  "In Progress",
  "Completed",
  "Cancelled",
];

export default function CustomerBookingFilters({ active, onChange }: Props) {
  return (
    <section aria-label="Filter bookings" className="min-w-0">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-xs font-bold text-[#F4FFF8]">Filter bookings</h2>

        <span className="text-[10px] text-[#819F8E]">
          {filters.length} statuses
        </span>
      </div>

      <div className="scrollbar-hide -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 xl:mx-0 xl:flex-col xl:gap-1.5 xl:overflow-visible xl:px-0 xl:pb-0">
        {filters.map((filter) => {
          const selected = active === filter;

          return (
            <button
              key={filter}
              type="button"
              onClick={() => onChange(filter)}
              aria-pressed={selected}
              className={`
                flex min-h-9 shrink-0 items-center justify-center
                rounded-full border px-3.5 py-2
                text-[10px] font-semibold transition-all duration-200
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-[#39FFC0]
                xl:w-full xl:justify-start xl:rounded-xl xl:px-3.5
                ${
                  selected
                    ? "border-[#00E5A0]/75 bg-transparent text-[#39FFC0] shadow-[0_0_14px_rgba(0,229,160,0.07)]"
                    : "border-[#174B36] bg-transparent text-[#A8C8B7] hover:border-[#087A55] hover:text-[#EAF7EF]"
                }
              `}
            >
              <span
                className={`mr-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                  selected
                    ? "bg-[#39FFC0] shadow-[0_0_8px_#00E5A0]"
                    : "bg-[#547B63]"
                }`}
              />
              {filter}
            </button>
          );
        })}
      </div>
    </section>
  );
}
