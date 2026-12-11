"use client";

import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  FileText,
  Layers3,
  XCircle,
} from "lucide-react";

import type { CustomerBookingSummary } from "@/api/services/customer-booking.service";

type Props = {
  summary: CustomerBookingSummary | null;
};

const statuses = [
  {
    key: "awaitingQuote",
    label: "Awaiting quote",
    icon: Clock3,
    color: "text-[#FFD166]",
  },
  {
    key: "quoted",
    label: "Quoted",
    icon: FileText,
    color: "text-[#8BD9F5]",
  },
  {
    key: "inProgress",
    label: "In progress",
    icon: AlertCircle,
    color: "text-[#39FFC0]",
  },
  {
    key: "completed",
    label: "Completed",
    icon: CheckCircle2,
    color: "text-[#39E89B]",
  },
  {
    key: "cancelled",
    label: "Cancelled",
    icon: XCircle,
    color: "text-[#FF8585]",
  },
] as const;

export function BookingSummary({ summary }: Props) {
  if (!summary) return null;

  return (
    <section className="w-full min-w-0">
      <div className="mb-3">
        <p className="text-[9px] font-bold uppercase tracking-[0.19em] text-[#39FFC0]">
          Booking activity
        </p>

        <h2 className="mt-1 text-lg font-bold tracking-tight text-[#F4FFF8]">
          Your overview
        </h2>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#087A55]/75 bg-[#071F18]/85 shadow-[0_10px_30px_rgba(0,0,0,0.16)]">
        {/* Total bookings */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#B8D9C7]">
              <Layers3 className="h-3.5 w-3.5 text-[#39FFC0]" />
              Total bookings
            </div>

            <div className="mt-1.5 flex items-baseline gap-2">
              <p className="text-[29px] font-bold leading-none tracking-tight text-[#F4FFF8] sm:text-[34px]">
                {summary.total}
              </p>

              <span className="text-[10px] text-[#8EAD9C]">All bookings</span>
            </div>
          </div>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#087A55]/80 bg-transparent text-[#39FFC0] sm:h-11 sm:w-11">
            <Layers3 className="h-5 w-5" strokeWidth={1.7} />
          </div>
        </div>

        {/* Booking statuses */}
        <div className="grid grid-cols-2 border-t border-[#174B36] sm:grid-cols-3 xl:grid-cols-5">
          {statuses.map((item, index) => {
            const Icon = item.icon;
            const value = summary[item.key];

            return (
              <div
                key={item.key}
                className={`
                  flex min-w-0 items-center gap-2.5
                  border-[#174B36] px-3 py-3
                  ${index % 2 === 0 ? "border-r" : ""}
                  ${index < 4 ? "border-b sm:border-b-0" : ""}
                  ${index < 3 ? "sm:border-r" : ""}
                  ${index === 3 ? "sm:border-r" : ""}
                  xl:border-b-0
                  xl:border-r
                  xl:last:border-r-0
                `}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${item.color}`}
                  strokeWidth={1.9}
                />

                <div className="min-w-0">
                  <p className="text-base font-bold leading-none text-[#F4FFF8]">
                    {value}
                  </p>

                  <p className="mt-1 truncate text-[9px] font-medium text-[#A8C8B7] sm:text-[10px]">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
