"use client";

export type NotificationFilter = "all" | "unread" | "read";

interface NotificationFiltersProps {
  value: NotificationFilter;
  onChange: (value: NotificationFilter) => void;
  unreadCount: number;
}

const filters: Array<{
  value: NotificationFilter;
  label: string;
}> = [
  {
    value: "all",
    label: "All",
  },
  {
    value: "unread",
    label: "Unread",
  },
  {
    value: "read",
    label: "Read",
  },
];

export default function NotificationFilters({
  value,
  onChange,
  unreadCount,
}: NotificationFiltersProps) {
  return (
    <div
      className="
        w-fit
        max-w-full
        overflow-x-auto
        rounded-[26px]
        border
        border-white/[0.06]
        bg-[#101b2a]
        p-2
        scrollbar-none
      "
    >
      <div className="flex w-max gap-2">
        {filters.map((filter) => {
          const active = value === filter.value;

          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => onChange(filter.value)}
              className={`
                flex
                items-center
                gap-2
                rounded-[18px]
                px-5
                py-3
                text-sm
                font-medium
                transition
                ${
                  active
                    ? "bg-emerald-400 text-[#071421] shadow-sm"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
                }
              `}
            >
              <span>{filter.label}</span>

              {filter.value === "unread" && unreadCount > 0 && (
                <span
                  className={`
                    flex
                    h-5
                    min-w-5
                    items-center
                    justify-center
                    rounded-full
                    px-1.5
                    text-[10px]
                    font-bold
                    ${
                      active
                        ? "bg-[#071421]/15 text-[#071421]"
                        : "bg-emerald-400/10 text-emerald-400"
                    }
                  `}
                >
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
