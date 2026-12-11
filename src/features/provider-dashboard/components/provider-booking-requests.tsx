"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";

import type { Booking } from "@/api/types/booking";

type Props = {
  bookings: Booking[];
  loading: boolean;
  actionLoading?: boolean;
  onAccept?: (id: string) => void | Promise<unknown>;
  onReject?: (id: string) => void | Promise<unknown>;
};

function formatBookingDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Schedule not available";
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export default function ProviderBookingRequests({
  bookings,
  loading,
  actionLoading = false,
  onAccept,
  onReject,
}: Props) {
  const booking = bookings[0];

  return (
    <section aria-label="New booking requests">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[16px] font-semibold tracking-[-0.35px] text-[#EDF3ED]">
            New booking requests
          </h2>

          <p className="mt-1 text-[11px] text-[#91ADA0]">
            Requests waiting for your attention
          </p>
        </div>

        <Link
          href="/providers/jobs"
          className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#A5CBB2] transition hover:text-[#E0EEE3]"
        >
          View all
          <ArrowRight size={14} />
        </Link>
      </div>

      {loading ? (
        <div className="animate-pulse rounded-[22px] border border-[#194638] bg-[#0A2B21] p-4">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-white/[0.07]" />

            <div className="flex-1 space-y-2">
              <div className="h-3 w-3/4 rounded bg-white/[0.08]" />
              <div className="h-2.5 w-1/2 rounded bg-white/[0.05]" />
            </div>
          </div>

          <div className="mt-4 h-14 rounded-xl bg-white/[0.05]" />
          <div className="mt-3 h-10 rounded-xl bg-white/[0.05]" />
        </div>
      ) : !booking ? (
        <div className="flex items-center gap-3 rounded-[22px] border border-[#1B4939] bg-[#0A2B21] p-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-[#285641] bg-[#153B2D] text-[#A5CBB2]">
            <Sparkles size={19} strokeWidth={1.8} />
          </div>

          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-[#E8F0E9]">
              You&apos;re all caught up
            </p>

            <p className="mt-1 text-[11px] leading-[1.6] text-[#91ADA0]">
              New booking requests will appear here when customers book your
              services.
            </p>
          </div>
        </div>
      ) : (
        <article
          aria-busy={actionLoading}
          className="overflow-hidden rounded-[22px] border border-[#20503D] bg-[#0A2B21] shadow-[0_10px_26px_rgba(0,0,0,0.12)]"
        >
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#83B99D]">
                Incoming request
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#665A35] bg-[#332F20] px-2.5 py-1 text-[9px] font-semibold text-[#D5BE82]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8A95D]" />
                New
              </span>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-[#285641] bg-[#153B2D] text-[#A6CBB1]">
                <Wrench size={20} strokeWidth={1.8} />
              </div>

              <div className="min-w-0">
                <h3 className="text-[14px] font-semibold leading-5 text-[#EDF3ED]">
                  {booking.serviceName || "Service request"}
                </h3>

                <p className="mt-0.5 text-[10px] text-[#91ADA0]">
                  Customer booking
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="min-w-0 rounded-[14px] border border-white/[0.05] bg-[#061F18]/55 p-3">
                <div className="flex items-center gap-1.5 text-[#8EAD9C]">
                  <MapPin size={13} />
                  <span className="text-[9px] font-medium">Location</span>
                </div>

                <p className="mt-1.5 truncate text-[11px] font-medium text-[#DCE9DF]">
                  {[booking.address?.city, booking.address?.state]
                    .filter(Boolean)
                    .join(", ") || "Not provided"}
                </p>
              </div>

              <div className="min-w-0 rounded-[14px] border border-white/[0.05] bg-[#061F18]/55 p-3">
                <div className="flex items-center gap-1.5 text-[#8EAD9C]">
                  <CalendarDays size={13} />
                  <span className="text-[9px] font-medium">Scheduled</span>
                </div>

                <p className="mt-1.5 truncate text-[11px] font-medium text-[#DCE9DF]">
                  {formatBookingDate(booking.scheduledStart)}
                </p>
              </div>
            </div>

            {booking.description && (
              <div className="mt-2.5 rounded-[14px] border border-white/[0.05] bg-[#061F18]/45 px-3 py-2.5">
                <div className="flex items-center gap-1.5 text-[#91B99E]">
                  <Clock3 size={12} />

                  <span className="text-[9px] font-semibold uppercase tracking-[0.12em]">
                    Customer&apos;s description
                  </span>
                </div>

                <p className="mt-1.5 line-clamp-2 text-[11px] leading-[1.6] text-[#C3D5C9]">
                  {booking.description}
                </p>
              </div>
            )}

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={actionLoading || !onReject}
                onClick={() => {
                  if (onReject) {
                    void onReject(booking.id);
                  }
                }}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#315346] bg-[#0B251D] px-3 text-[11px] font-semibold text-[#B7C9BD] transition hover:border-[#79504A] hover:bg-[#2B201F] hover:text-[#E0B0A7] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X size={14} />
                Reject
              </button>

              <button
                type="button"
                disabled={actionLoading || !onAccept}
                onClick={() => {
                  if (onAccept) {
                    void onAccept(booking.id);
                  }
                }}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#397253] bg-[#1A523B] px-3 text-[11px] font-semibold text-[#E3F0E5] transition hover:bg-[#226246] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Check size={14} />
                {actionLoading ? "Updating..." : "Accept"}
              </button>
            </div>

            <Link
              href="/providers/jobs"
              className="mt-3 flex items-center justify-center gap-1.5 border-t border-white/[0.065] pt-3 text-[11px] font-semibold text-[#A7CBB3] transition hover:text-[#E0EEE3]"
            >
              Review full request
              <ArrowRight size={13} />
            </Link>
          </div>
        </article>
      )}
    </section>
  );
}
