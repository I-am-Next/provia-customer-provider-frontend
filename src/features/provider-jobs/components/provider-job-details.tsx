"use client";

import {
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  UserRound,
  CircleAlert,
  PackageCheck,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { ReactNode } from "react";

import type { Booking, BookingStatus } from "@/api/types/booking";
import ProviderJobActions from "./provider-job-actions";
import ProviderJobStatusPill from "./provider-job-status-pill";
import ProviderQuoteSummary from "./provider-quote-summary";
import { useBookingQuote } from "../hooks/use-booking-quote";

type Props = {
  booking: Booking;
  loading?: boolean;
  onAccept?: (bookingId: string) => void | Promise<void>;
  onDecline?: (bookingId: string) => void | Promise<void>;
  onSubmitQuote?: () => void;
  onRequestMaterials?: (bookingId: string) => void | Promise<void>;
  onStartWork?: (bookingId: string) => void | Promise<void>;
  onCompleteWork?: (bookingId: string) => void | Promise<void>;
  onRequestWithdrawal?: (bookingId: string) => void | Promise<void>;
};

type TimelineStage = {
  title: string;
  description: string;
  icon: typeof Check;
  statuses: BookingStatus[];
};

const timelineStages: TimelineStage[] = [
  {
    title: "Booking requested",
    description: "The customer submitted the booking request.",
    icon: CalendarDays,
    statuses: [
      "REQUESTED",
      "AWAITING_QUOTE",
      "QUOTE_SENT",
      "QUOTE_ACCEPTED",
      "QUOTE_REJECTED",
      "PAYMENT_COMPLETED",
      "MATERIALS_RELEASED",
      "IN_PROGRESS",
      "COMPLETED",
      "COMPLETION_CONFIRMED",
    ],
  },
  {
    title: "Provider accepted",
    description: "You accepted the customer's booking.",
    icon: UserRound,
    statuses: [
      "AWAITING_QUOTE",
      "QUOTE_SENT",
      "QUOTE_ACCEPTED",
      "QUOTE_REJECTED",
      "PAYMENT_COMPLETED",
      "MATERIALS_RELEASED",
      "IN_PROGRESS",
      "COMPLETED",
      "COMPLETION_CONFIRMED",
    ],
  },
  {
    title: "Quotation sent",
    description: "You submitted your quotation to the customer.",
    icon: Wrench,
    statuses: [
      "QUOTE_SENT",
      "QUOTE_ACCEPTED",
      "PAYMENT_COMPLETED",
      "MATERIALS_RELEASED",
      "IN_PROGRESS",
      "COMPLETED",
      "COMPLETION_CONFIRMED",
    ],
  },
  {
    title: "Quote accepted",
    description: "The customer accepted your quotation.",
    icon: Check,
    statuses: [
      "QUOTE_ACCEPTED",
      "PAYMENT_COMPLETED",
      "MATERIALS_RELEASED",
      "IN_PROGRESS",
      "COMPLETED",
      "COMPLETION_CONFIRMED",
    ],
  },
  {
    title: "Payment secured",
    description: "The customer's payment has been confirmed.",
    icon: ShieldCheck,
    statuses: [
      "PAYMENT_COMPLETED",
      "MATERIALS_RELEASED",
      "IN_PROGRESS",
      "COMPLETED",
      "COMPLETION_CONFIRMED",
    ],
  },
  {
    title: "Materials released",
    description: "The materials advance has been released from escrow.",
    icon: PackageCheck,
    statuses: [
      "MATERIALS_RELEASED",
      "IN_PROGRESS",
      "COMPLETED",
      "COMPLETION_CONFIRMED",
    ],
  },
  {
    title: "Work started",
    description: "You have started working on the project.",
    icon: Wrench,
    statuses: ["IN_PROGRESS", "COMPLETED", "COMPLETION_CONFIRMED"],
  },
  {
    title: "Work completed",
    description: "You marked the work as completed.",
    icon: Check,
    statuses: ["COMPLETED", "COMPLETION_CONFIRMED"],
  },
  {
    title: "Completion confirmed",
    description: "The customer confirmed successful completion.",
    icon: ShieldCheck,
    statuses: ["COMPLETION_CONFIRMED"],
  },
];

function formatDate(value?: string) {
  if (!value) return "Not scheduled";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not scheduled";

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function getDuration(booking: Booking) {
  const start = new Date(booking.scheduledStart).getTime();
  const end = new Date(booking.scheduledEnd).getTime();

  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
    return 1;
  }

  return Math.max(1, Math.ceil((end - start) / 86_400_000));
}

function getTimelineIndex(status: BookingStatus) {
  const statusIndexes: Partial<Record<BookingStatus, number>> = {
    REQUESTED: 0,
    AWAITING_QUOTE: 1,
    QUOTE_SENT: 2,
    QUOTE_ACCEPTED: 3,
    PAYMENT_COMPLETED: 4,
    MATERIALS_RELEASED: 5,
    IN_PROGRESS: 6,
    COMPLETED: 7,
    COMPLETION_CONFIRMED: 8,
  };

  return statusIndexes[status] ?? 0;
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-white/[0.07] bg-white/[0.035] p-3.5">
      <div className="flex items-center gap-2 text-[#00D995]">
        {icon}
        <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8CB9A2]">
          {label}
        </span>
      </div>

      <p className="mt-2 break-words text-[13px] font-semibold leading-5 text-[#EAF3EC]">
        {value}
      </p>
    </div>
  );
}

function BookingTimeline({ status }: { status: BookingStatus }) {
  const currentIndex = getTimelineIndex(status);
  const isTerminal =
    status === "REJECTED" ||
    status === "EXPIRED" ||
    status === "CANCELLED" ||
    status === "QUOTE_REJECTED";

  const terminalLabels: Record<string, string> = {
    REJECTED: "Booking rejected",
    EXPIRED: "Booking expired",
    CANCELLED: "Booking cancelled",
    QUOTE_REJECTED: "Quotation rejected",
  };

  return (
    <section className="rounded-[22px] border border-[#24523E] bg-[#09251C] p-4 sm:p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#72B895]">
            Progress tracker
          </p>
          <h3 className="mt-1 text-[16px] font-bold text-[#F0F6F1]">
            Booking journey
          </h3>
        </div>

        <span className="rounded-full border border-[#397253]/50 bg-[#16412E] px-2.5 py-1 text-[10px] font-semibold text-[#A9D8B8]">
          {isTerminal
            ? "Closed"
            : `${currentIndex + 1} of ${timelineStages.length}`}
        </span>
      </div>

      {isTerminal && (
        <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-[#80504A]/40 bg-[#351F20]/50 p-3">
          <CircleAlert size={16} className="mt-0.5 shrink-0 text-[#DDA69C]" />
          <div>
            <p className="text-xs font-semibold text-[#E8B9B0]">
              {terminalLabels[status]}
            </p>
            <p className="mt-1 text-[10px] leading-4 text-[#BD938D]">
              This booking has entered a closed state.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-0">
        {timelineStages.map((stage, index) => {
          const completed = stage.statuses.includes(status);
          const current = index === currentIndex && !isTerminal;
          const Icon = stage.icon;
          const last = index === timelineStages.length - 1;

          return (
            <div key={stage.title} className="relative flex gap-3.5">
              <div className="flex w-7 shrink-0 flex-col items-center">
                <div
                  className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                    completed
                      ? "border-[#32865C] bg-[#18563A] text-[#B8E8C8]"
                      : "border-white/[0.12] bg-[#102D23] text-[#668777]"
                  } ${
                    current
                      ? "ring-4 ring-[#00D995]/10 shadow-[0_0_18px_rgba(0,217,149,.18)]"
                      : ""
                  }`}
                >
                  {completed ? (
                    <Check size={14} strokeWidth={2.5} />
                  ) : (
                    <Icon size={13} />
                  )}
                </div>

                {!last && (
                  <div
                    className={`my-1 min-h-[35px] w-px flex-1 ${
                      completed ? "bg-[#32865C]/70" : "bg-white/[0.09]"
                    }`}
                  />
                )}
              </div>

              <div className={`min-w-0 flex-1 pb-5 ${last ? "pb-0" : ""}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={`text-[12px] font-semibold ${
                      completed ? "text-[#E7F3E9]" : "text-[#718F7E]"
                    }`}
                  >
                    {stage.title}
                  </p>

                  {current && (
                    <span className="rounded-full border border-[#32865C]/50 bg-[#16412E] px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-[#A9DDB9]">
                      Current
                    </span>
                  )}
                </div>

                <p
                  className={`mt-1 text-[10px] leading-[1.6] ${
                    completed ? "text-[#9AB7A5]" : "text-[#607C6D]"
                  }`}
                >
                  {stage.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function ProviderJobDetails({
  booking,
  loading = false,
  onAccept,
  onDecline,
  onSubmitQuote,
  onRequestMaterials,
  onStartWork,
  onCompleteWork,
}: Props) {
  const duration = getDuration(booking);
  const { quote, loading: quoteLoading } = useBookingQuote(booking.id);

  const location =
    [booking.address?.city, booking.address?.state]
      .filter(Boolean)
      .join(", ") || "Location not provided";

  return (
    <div className="space-y-4">
      {/* Booking overview */}
      <section className="overflow-hidden rounded-[26px] border border-[#244B3B] bg-gradient-to-br from-[#10251F] via-[#10231F] to-[#142333] shadow-[0_16px_40px_rgba(0,0,0,.18)]">
        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#00D995]">
              Booking details
            </p>
            <ProviderJobStatusPill status={booking.status} />
          </div>

          <h1 className="mt-3 text-[23px] font-extrabold leading-[1.2] tracking-[-0.6px] text-[#F2F7F2]">
            {booking.serviceName}
          </h1>

          {booking.description && (
            <p className="mt-2 max-w-2xl whitespace-pre-wrap text-[12px] leading-[1.8] text-[#9FB5A8]">
              {booking.description}
            </p>
          )}

          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <InfoCard
              icon={<UserRound size={14} />}
              label="Customer"
              value="Customer booking"
            />

            <InfoCard
              icon={<MapPin size={14} />}
              label="Location"
              value={location}
            />

            <InfoCard
              icon={<CalendarDays size={14} />}
              label="Scheduled"
              value={formatDate(booking.scheduledStart)}
            />

            <InfoCard
              icon={<Clock3 size={14} />}
              label="Duration"
              value={`${duration} ${duration === 1 ? "day" : "days"}`}
            />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <BookingTimeline status={booking.status} />

      {/* Provider actions */}
      <section className="rounded-[22px] border border-[#285541] bg-[#0B2B20] p-4">
        <div className="mb-3">
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#82B99A]">
            Next step
          </p>
          <h3 className="mt-1 text-[15px] font-bold text-[#EDF5EF]">
            Manage this booking
          </h3>
        </div>

        <ProviderJobActions
          bookingId={booking.id}
          status={booking.status}
          loading={loading}
          onAccept={onAccept}
          onDecline={onDecline}
          onSubmitQuote={onSubmitQuote}
          onRequestMaterials={onRequestMaterials}
          onStartWork={onStartWork}
          onCompleteWork={onCompleteWork}
        />
      </section>

      {/* Quote summary */}
      {!quoteLoading && quote && (
        <div className="overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#10251F] p-4">
          <ProviderQuoteSummary quote={quote} />
        </div>
      )}
    </div>
  );
}
