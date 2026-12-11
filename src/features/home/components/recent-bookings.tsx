"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  MapPin,
} from "lucide-react";

import type { Booking } from "@/api/types/booking";

type Props = {
  bookings: Booking[];
  upcomingBooking: Booking | null;
  loading: boolean;
  error: string | null;
};

export function RecentBookings({
  bookings,
  upcomingBooking,
  loading,
  error,
}: Props) {
  if (loading) return <RecentBookingsSkeleton />;

  return (
    <section className="w-full min-w-0">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.19em] text-[#39FFC0]">
            Your activity
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-[#F4FFF8]">
            Recent bookings
          </h2>
        </div>

        <Link
          href="/customer/bookings"
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#087A55]/75 bg-transparent px-3 py-2 text-[11px] font-semibold text-[#8BFFD5] transition hover:border-[#39FFC0] hover:bg-[#00E5A0]/[0.05]"
        >
          View all
          <ArrowRight size={13} />
        </Link>
      </div>

      {error ? (
        <div className="rounded-2xl border border-[#754C43]/60 bg-[#201714]/75 p-4">
          <p className="text-xs leading-5 text-[#D8C1B8]">
            We couldn't load your booking activity right now.
          </p>
          <Link
            href="/customer/bookings"
            className="mt-3 inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#A16B5C]/70 bg-transparent px-3 py-2 text-xs font-semibold text-[#E9C8BC] transition hover:bg-white/[0.035]"
          >
            Open My Bookings
            <ArrowRight size={13} />
          </Link>
        </div>
      ) : !bookings.length && !upcomingBooking ? (
        <div className="flex items-center gap-3 rounded-2xl border border-[#174B36] bg-[#061812]/85 px-4 py-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#087A55]/75 bg-transparent text-[#39FFC0]">
            <ClipboardList size={19} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-xs font-semibold text-[#EAF7EF]">
              No bookings yet
            </h3>
            <p className="mt-1 text-[10px] leading-4 text-[#91B3A0]">
              Your booking activity will appear here.
            </p>
          </div>

          <Link
            href="/search"
            aria-label="Find a professional"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00E5A0]/65 bg-transparent text-[#39FFC0] transition hover:border-[#39FFC0] hover:bg-[#00E5A0]/[0.06]"
          >
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {upcomingBooking && (
            <Link
              href={`/customer/bookings?bookingId=${upcomingBooking.id}`}
              className="
                group block rounded-2xl border border-[#00A875]/65
                bg-[#071F18]/90 p-4 transition
                hover:border-[#00E5A0]/75
                hover:bg-[#09271D]
              "
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#39FFC0]">
                  <Clock3 size={13} />
                  Upcoming booking
                </div>

                <span className="rounded-full border border-[#087A55]/75 bg-transparent px-2.5 py-1 text-[9px] font-semibold text-[#8BFFD5]">
                  {getStatusLabel(upcomingBooking.status)}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#087A55]/70 bg-transparent text-[#39FFC0]">
                  <CalendarDays size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-[#F4FFF8]">
                    {upcomingBooking.serviceName}
                  </h3>

                  <p className="mt-1 text-[10px] text-[#A8C8B7]">
                    {formatDate(upcomingBooking.scheduledStart)}
                  </p>
                </div>

                <ArrowRight
                  size={16}
                  className="shrink-0 text-[#39FFC0] transition-transform group-hover:translate-x-1"
                />
              </div>

              <div className="mt-3 flex items-center gap-1.5 border-t border-[#174B36] pt-3 text-[10px] text-[#9CB9A8]">
                <MapPin size={12} className="shrink-0 text-[#39FFC0]" />
                <span className="truncate">
                  {upcomingBooking.address.city}
                  {upcomingBooking.address.state
                    ? `, ${upcomingBooking.address.state}`
                    : ""}
                </span>
              </div>
            </Link>
          )}

          {bookings.length > 0 && (
            <div className="overflow-hidden rounded-2xl border border-[#174B36] bg-[#061812]/85">
              {bookings.slice(0, 3).map((booking, index) => (
                <Link
                  key={booking.id}
                  href={`/customer/bookings?bookingId=${booking.id}`}
                  className={`
                    group flex min-w-0 items-center gap-3 px-4 py-3
                    transition hover:bg-[#00E5A0]/[0.035]
                    ${index > 0 ? "border-t border-[#174B36]" : ""}
                  `}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#087A55]/60 bg-transparent text-[#39FFC0]">
                    <ClipboardList size={16} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-xs font-semibold text-[#EAF7EF]">
                      {booking.serviceName}
                    </h3>
                    <p className="mt-1 truncate text-[10px] text-[#829F8F]">
                      {formatDate(booking.createdAt)}
                    </p>
                  </div>

                  <BookingStatus status={booking.status} />

                  <ArrowRight
                    size={13}
                    className="shrink-0 text-[#789889] transition-transform group-hover:translate-x-0.5 group-hover:text-[#39FFC0]"
                  />
                </Link>
              ))}
            </div>
          )}

          <Link
            href="/customer/bookings"
            className="inline-flex min-h-9 items-center gap-1.5 text-[11px] font-semibold text-[#8BFFD5] transition hover:text-[#39FFC0]"
          >
            See all booking activity
            <ArrowRight size={13} />
          </Link>
        </div>
      )}
    </section>
  );
}

function RecentBookingsSkeleton() {
  return (
    <section className="w-full">
      <div className="mb-4 space-y-2">
        <div className="h-2.5 w-24 animate-pulse rounded bg-white/[0.07]" />
        <div className="h-5 w-36 animate-pulse rounded bg-white/[0.07]" />
      </div>

      <div className="space-y-3">
        <div className="h-[112px] animate-pulse rounded-2xl border border-[#174B36] bg-[#071F18]" />
        <div className="h-[116px] animate-pulse rounded-2xl border border-[#174B36] bg-[#061812]" />
      </div>
    </section>
  );
}

function BookingStatus({ status }: { status: Booking["status"] }) {
  const labels: Record<Booking["status"], string> = {
    REQUESTED: "Requested",
    REJECTED: "Rejected",
    EXPIRED: "Expired",
    AWAITING_QUOTE: "Awaiting quote",
    QUOTE_SENT: "Quoted",
    QUOTE_ACCEPTED: "Awaiting payment",
    QUOTE_REJECTED: "Quote rejected",
    PAYMENT_COMPLETED: "Paid",
    MATERIALS_RELEASED: "Materials released",
    IN_PROGRESS: "In progress",
    COMPLETED: "Awaiting confirmation",
    COMPLETION_CONFIRMED: "Confirmed",
    CANCELLED: "Cancelled",
  };

  return (
    <span className="max-w-[105px] shrink-0 truncate rounded-full border border-[#087A55]/70 bg-transparent px-2 py-1 text-[9px] font-semibold text-[#A9DCC0]">
      {labels[status]}
    </span>
  );
}

function getStatusLabel(status: Booking["status"]) {
  const labels: Record<Booking["status"], string> = {
    REQUESTED: "Requested",
    REJECTED: "Rejected",
    EXPIRED: "Expired",
    AWAITING_QUOTE: "Awaiting quote",
    QUOTE_SENT: "Quoted",
    QUOTE_ACCEPTED: "Awaiting payment",
    QUOTE_REJECTED: "Quote rejected",
    PAYMENT_COMPLETED: "Paid",
    MATERIALS_RELEASED: "Materials released",
    IN_PROGRESS: "In progress",
    COMPLETED: "Awaiting confirmation",
    COMPLETION_CONFIRMED: "Confirmed",
    CANCELLED: "Cancelled",
  };

  return labels[status];
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
