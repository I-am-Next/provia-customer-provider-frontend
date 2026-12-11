"use client";

import { Check } from "lucide-react";

import type { BookingStatus } from "@/api/types/booking";

type Props = {
  bookingStatus: BookingStatus;
};

type TimelineItemConfig = {
  status: BookingStatus;
  title: string;
  subtitle: string;
};

const progressStatuses: BookingStatus[] = [
  "REQUESTED",
  "AWAITING_QUOTE",
  "QUOTE_SENT",
  "QUOTE_ACCEPTED",
  "PAYMENT_COMPLETED",
  "MATERIALS_RELEASED",
  "IN_PROGRESS",
  "COMPLETED",
  "COMPLETION_CONFIRMED",
];

const timelineItems: TimelineItemConfig[] = [
  {
    status: "REQUESTED",
    title: "Booking requested",
    subtitle: "Your request has been submitted.",
  },
  {
    status: "AWAITING_QUOTE",
    title: "Provider accepted",
    subtitle: "The provider is reviewing your request.",
  },
  {
    status: "QUOTE_SENT",
    title: "Quotation received",
    subtitle: "Your provider has sent a quotation.",
  },
  {
    status: "QUOTE_ACCEPTED",
    title: "Quotation accepted",
    subtitle: "You accepted the proposed quotation.",
  },
  {
    status: "PAYMENT_COMPLETED",
    title: "Payment secured",
    subtitle: "Your payment has been confirmed.",
  },
  {
    status: "MATERIALS_RELEASED",
    title: "Materials advance released",
    subtitle: "The approved materials advance has been released.",
  },
  {
    status: "IN_PROGRESS",
    title: "Work in progress",
    subtitle: "Your provider is carrying out the work.",
  },
  {
    status: "COMPLETED",
    title: "Work completed",
    subtitle: "The provider is waiting for your confirmation.",
  },
  {
    status: "COMPLETION_CONFIRMED",
    title: "Booking completed",
    subtitle: "You confirmed the work is complete.",
  },
];

const terminal: Partial<
  Record<BookingStatus, { title: string; subtitle: string }>
> = {
  QUOTE_REJECTED: {
    title: "Quotation rejected",
    subtitle: "You rejected the provider's quotation.",
  },
  REJECTED: {
    title: "Booking rejected",
    subtitle: "The provider rejected this booking request.",
  },
  EXPIRED: {
    title: "Booking expired",
    subtitle: "This booking request has expired.",
  },
  CANCELLED: {
    title: "Booking cancelled",
    subtitle: "This booking has been cancelled.",
  },
};

export default function CustomerBookingTimeline({ bookingStatus }: Props) {
  const currentIndex = progressStatuses.indexOf(bookingStatus);

  const terminalState = terminal[bookingStatus];

  const visibleItems =
    bookingStatus === "REJECTED"
      ? timelineItems.slice(0, 1)
      : bookingStatus === "QUOTE_REJECTED"
        ? timelineItems.slice(0, 3)
        : bookingStatus === "EXPIRED"
          ? timelineItems.slice(0, Math.max(1, currentIndex + 1))
          : bookingStatus === "CANCELLED"
            ? timelineItems.slice(0, Math.max(1, currentIndex + 1))
            : timelineItems;

  return (
    <section className="rounded-[26px] border border-[#234B39] bg-[#0B211A] p-5 sm:p-6">
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#86B69A]">
        Progress tracker
      </p>

      <div className="mt-1 flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-[#EDF4EF]">Booking journey</h3>

        <span className="text-xs text-[#91AA9B]">
          {terminalState
            ? "Closed"
            : `${Math.max(1, currentIndex + 1)} of ${timelineItems.length}`}
        </span>
      </div>

      <ol className="mt-6 space-y-0">
        {visibleItems.map((item, index) => {
          const complete = !terminalState && index <= currentIndex;

          const current = !terminalState && index === currentIndex;

          return (
            <li
              key={item.status}
              className="relative flex gap-3 pb-6 last:pb-0"
            >
              {index < visibleItems.length - 1 && (
                <span
                  className={`absolute left-[13px] top-7 h-[calc(100%-12px)] w-px ${
                    complete && index < currentIndex
                      ? "bg-[#397858]"
                      : "bg-[#294638]"
                  }`}
                />
              )}

              <span
                className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                  complete
                    ? "border-[#397858] bg-[#164532] text-[#B9D9C3]"
                    : "border-[#345344] bg-[#10271E] text-[#688474]"
                }`}
              >
                {complete ? (
                  <Check size={14} />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                )}
              </span>

              <div className="min-w-0 pt-0.5">
                <p
                  className={`text-sm font-semibold ${
                    complete ? "text-[#E7F0E9]" : "text-[#789181]"
                  }`}
                >
                  {item.title}

                  {current && (
                    <span className="ml-2 rounded-full border border-[#35654D] bg-[#164532] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#B9D9C3]">
                      Current
                    </span>
                  )}
                </p>

                <p className="mt-1 text-xs leading-5 text-[#819A8B]">
                  {item.subtitle}
                </p>
              </div>
            </li>
          );
        })}

        {terminalState && (
          <li className="flex gap-3 pt-1">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#52715F] bg-[#183426] text-[#B9D9C3]">
              !
            </span>

            <div className="pt-0.5">
              <p className="text-sm font-semibold text-[#DCE9DF]">
                {terminalState.title}
              </p>

              <p className="mt-1 text-xs leading-5 text-[#819A8B]">
                {terminalState.subtitle}
              </p>
            </div>
          </li>
        )}
      </ol>
    </section>
  );
}
