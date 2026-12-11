"use client";

import Link from "next/link";

import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";

import type { Booking } from "@/api/types/booking";

import CustomerBookingStatusPill from "./customer-booking-status-pill";

type Props = {
  booking: Booking;
};

function formatDate(value: string): string {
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

export default function CustomerBookingCard({ booking }: Props) {
  const location = [booking.address?.city, booking.address?.state]
    .filter(Boolean)
    .join(", ");

  return (
    <Link
      href={`/booking/${booking.id}`}
      className="
        group flex min-w-0 flex-col rounded-2xl
        border border-[#174B36]
        bg-[#071F18]/90 p-4
        transition-all duration-200
        hover:border-[#00A875]/65
        hover:shadow-[0_8px_28px_rgba(0,229,160,0.045)]
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-[#39FFC0]
        sm:p-5
      "
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#39FFC0]">
            Booking request
          </p>

          <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-5 text-[#F4FFF8] sm:text-[15px]">
            {booking.serviceName}
          </h3>
        </div>

        <CustomerBookingStatusPill status={booking.status} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#087A55]/65 bg-transparent text-[#39FFC0]">
            <CalendarDays className="h-3.5 w-3.5" />
          </div>

          <div className="min-w-0">
            <p className="text-[9px] text-[#819F8E]">Scheduled date</p>
            <p className="mt-0.5 truncate text-[11px] font-medium text-[#D5E9DC]">
              {formatDate(booking.scheduledStart)}
            </p>
          </div>
        </div>

        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#087A55]/65 bg-transparent text-[#39FFC0]">
            <MapPin className="h-3.5 w-3.5" />
          </div>

          <div className="min-w-0">
            <p className="text-[9px] text-[#819F8E]">Service location</p>
            <p className="mt-0.5 truncate text-[11px] font-medium text-[#D5E9DC]">
              {location || "Location not provided"}
            </p>
          </div>
        </div>
      </div>

      {booking.description && (
        <p className="mt-4 line-clamp-2 border-t border-[#174B36] pt-3 text-[10px] leading-[1.7] text-[#91B3A0]">
          {booking.description}
        </p>
      )}

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#174B36] pt-3">
        <span className="text-[10px] font-medium text-[#91B3A0]">
          View booking details
        </span>

        <span
          aria-hidden="true"
          className="
            flex h-8 w-8 shrink-0 items-center justify-center
            rounded-lg border border-[#087A55]/75
            bg-transparent text-[#39FFC0]
            transition-all duration-200
            group-hover:border-[#39FFC0]
            group-hover:shadow-[0_0_14px_rgba(0,229,160,0.10)]
          "
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
