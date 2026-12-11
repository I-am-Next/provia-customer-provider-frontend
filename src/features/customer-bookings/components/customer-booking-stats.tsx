"use client";

import { CalendarDays, CheckCircle2, Clock3, LoaderCircle } from "lucide-react";

import type { CustomerBookingSummary } from "@/api/services/customer-booking.service";

type Props = {
  summary: CustomerBookingSummary | null;
  loading: boolean;
};

const statistics = [
  {
    key: "total",
    label: "Total bookings",
    icon: CalendarDays,
    accent: "text-[#39FFC0]",
  },
  {
    key: "inProgress",
    label: "In progress",
    icon: LoaderCircle,
    accent: "text-[#8BD9F5]",
  },
  {
    key: "awaitingQuote",
    label: "Awaiting quote",
    icon: Clock3,
    accent: "text-[#FFD166]",
  },
  {
    key: "completed",
    label: "Completed",
    icon: CheckCircle2,
    accent: "text-[#39E89B]",
  },
] as const;

export default function CustomerBookingStats({ summary, loading }: Props) {
  return (
    <section
      aria-label="Booking overview"
      className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4"
    >
      {statistics.map((item) => {
        const Icon = item.icon;
        const value = summary?.[item.key] ?? 0;

        return (
          <div
            key={item.key}
            className="
              flex min-w-0 items-center gap-3
              rounded-2xl border border-[#174B36]
              bg-[#071F18]/85 px-3 py-3
              transition-colors duration-200
              hover:border-[#087A55]/80
              sm:px-4 sm:py-3.5
            "
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#087A55]/65 bg-transparent">
              <Icon
                className={`h-[17px] w-[17px] ${item.accent}`}
                strokeWidth={1.8}
              />
            </div>

            <div className="min-w-0">
              <p className="truncate text-[9px] font-medium text-[#91B3A0] sm:text-[10px]">
                {item.label}
              </p>

              {loading ? (
                <div className="mt-1.5 h-6 w-8 animate-pulse rounded bg-white/[0.09]" />
              ) : (
                <p className="mt-0.5 text-xl font-bold leading-none tracking-tight text-[#F4FFF8] sm:text-2xl">
                  {value}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
