"use client";

import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  Clock3,
  FileText,
  MapPin,
  UserRound,
} from "lucide-react";
import { useRouter } from "next/navigation";

import type { Booking, BookingStatus } from "@/api/types/booking";
import ProviderJobStatusPill from "./provider-job-status-pill";

type Props = {
  booking: Booking;
  loading?: boolean;
  onAccept?: (id: string) => void | Promise<unknown>;
  onDecline?: (id: string) => void | Promise<unknown>;
  onCreateQuote?: (booking: Booking) => void;
};

const currency = new Intl.NumberFormat("en-NG", {
  maximumFractionDigits: 0,
});

const progressByStatus: Partial<Record<BookingStatus, number>> = {
  QUOTE_ACCEPTED: 25,
  PAYMENT_COMPLETED: 35,
  MATERIALS_RELEASED: 50,
  IN_PROGRESS: 65,
  COMPLETED: 90,
  COMPLETION_CONFIRMED: 100,
};

const completedStatuses: BookingStatus[] = [
  "COMPLETED",
  "COMPLETION_CONFIRMED",
];

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatTime(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-NG", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function timeAgo(value: string) {
  const date = new Date(value);
  const difference = Date.now() - date.getTime();

  if (!Number.isFinite(difference) || difference < 0) {
    return "Recently added";
  }

  const hours = Math.floor(difference / 3_600_000);

  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);

  return `${days}d ago`;
}

export default function ProviderJobCard({
  booking,
  loading = false,
  onAccept,
  onDecline,
  onCreateQuote,
}: Props) {
  const router = useRouter();

  const isRequest = booking.status === "REQUESTED";
  const needsQuote = booking.status === "AWAITING_QUOTE";
  const isCompleted = completedStatuses.includes(booking.status);

  const progress = progressByStatus[booking.status];

  const location = [booking.address?.city, booking.address?.state]
    .filter(Boolean)
    .join(", ");

  const scheduledDate = formatDate(booking.scheduledStart);
  const scheduledTime = formatTime(booking.scheduledStart);

  function openDetails() {
    router.push(`/providers/jobs/${booking.id}`);
  }

  async function handleAccept() {
    if (!onAccept || loading) {
      return;
    }

    await onAccept(booking.id);
    router.push(`/provider/jobs/${booking.id}`);
  }

  async function handleDecline() {
    if (!onDecline || loading) {
      return;
    }

    await onDecline(booking.id);
  }

  return (
    <article className="overflow-hidden rounded-[23px] border border-[#1B4939] bg-[#0A2B21] shadow-[0_10px_28px_rgba(0,0,0,0.12)] transition hover:border-[#32634A]">
      <div className="p-4">
        <button
          type="button"
          onClick={openDetails}
          className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6CA987] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A2B21]"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[17px] border border-[#285541] bg-[#143D2D] text-[#A6CDB2]">
              <BriefcaseBusiness size={23} strokeWidth={1.7} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="min-w-0 flex-1 text-[14px] font-semibold leading-5 text-[#EDF3ED]">
                  {booking.serviceName}
                </h3>

                <ProviderJobStatusPill status={booking.status} />
              </div>

              <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#9CB4A6]">
                <UserRound size={13} className="shrink-0 text-[#779889]" />
                <span>Customer booking</span>
              </div>

              <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#9CB4A6]">
                <MapPin size={13} className="shrink-0 text-[#779889]" />

                <span className="truncate">
                  {location || "Location unavailable"}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-end justify-between gap-3 border-t border-white/[0.065] pt-3">
            <div>
              <p className="text-[10px] text-[#829F90]">Booking amount</p>

              <p className="mt-0.5 text-[18px] font-bold tracking-[-0.035em] text-[#E8F0E9]">
                ₦{currency.format(booking.price ?? 0)}
              </p>
            </div>

            <div className="text-right">
              <div className="flex items-center justify-end gap-1.5 text-[10px] text-[#9CB4A6]">
                <CalendarDays size={12} />
                <span>{scheduledDate}</span>
              </div>

              {scheduledTime && (
                <p className="mt-1 text-[10px] text-[#819B8E]">
                  {scheduledTime}
                </p>
              )}
            </div>
          </div>
        </button>

        {/* New booking request actions */}

        {isRequest && (
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={loading || !onDecline}
              onClick={() => void handleDecline()}
              className="h-10 rounded-xl border border-[#315346] bg-[#0B251D] px-3 text-[11px] font-semibold text-[#B7C9BD] transition hover:bg-[#123328] disabled:opacity-50"
            >
              Decline
            </button>

            <button
              type="button"
              disabled={loading || !onAccept}
              onClick={() => void handleAccept()}
              className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#397253] bg-[#1A523B] px-3 text-[11px] font-semibold text-[#E3F0E5] transition hover:bg-[#226246] disabled:opacity-50"
            >
              <Check size={14} />
              {loading ? "Processing..." : "Accept request"}
            </button>
          </div>
        )}

        {/* Quote creation action */}

        {needsQuote && (
          <div className="mt-4 rounded-[16px] border border-[#397253]/70 bg-[#071F18]/65 p-3.5">
            <div className="flex items-start gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#17432F] text-[#A9D5B6]">
                <FileText size={17} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#E7F1E8]">
                  Ready for your quotation
                </p>

                <p className="mt-1 text-[10px] leading-4 text-[#91AD9C]">
                  Add your labour and materials estimate for the customer to
                  review.
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={loading || !onCreateQuote}
              onClick={() => onCreateQuote?.(booking)}
              className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#2E8054] px-3 text-xs font-semibold text-white transition hover:bg-[#399664] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FileText size={14} />
              Create quotation
            </button>
          </div>
        )}

        {/* Job progress */}

        {progress !== undefined && !isCompleted && (
          <div className="mt-4 rounded-[15px] border border-[#204B3A] bg-[#071F18]/70 p-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#B9CCBE]">
                <Clock3 size={13} className="text-[#8FB99C]" />

                <span>
                  {booking.status === "IN_PROGRESS"
                    ? "Job in progress"
                    : "Job progress"}
                </span>
              </div>

              <span className="text-[11px] font-semibold text-[#C4D9C9]">
                {progress}%
              </span>
            </div>

            <div className="mt-2 h-[5px] overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-[#72B18D] transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {!isRequest && (
          <button
            type="button"
            onClick={openDetails}
            className="mt-3 flex w-full items-center justify-end gap-1.5 border-t border-white/[0.065] pt-3 text-[11px] font-semibold text-[#A7CBB3] transition hover:text-[#D4E8D9]"
          >
            View job details
            <ArrowRight size={13} />
          </button>
        )}
      </div>

      {isRequest && (
        <div className="flex items-center justify-between border-t border-white/[0.055] bg-[#071F18]/45 px-4 py-2.5">
          <span className="text-[10px] text-[#819B8E]">
            Received {timeAgo(booking.createdAt)}
          </span>

          <span className="text-[10px] font-medium text-[#A9C9B4]">
            Booking request
          </span>
        </div>
      )}
    </article>
  );
}
