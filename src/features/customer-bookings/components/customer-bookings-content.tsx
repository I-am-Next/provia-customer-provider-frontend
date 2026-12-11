"use client";

import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ClipboardList,
  RefreshCw,
} from "lucide-react";

import CustomerBookingCard from "./customer-booking-card";
import type { CustomerBookingFilter } from "./customer-booking-filters";
import { useCustomerBookings } from "../hooks/use-customer-bookings";

interface Props {
  filter: CustomerBookingFilter;
}

export default function CustomerBookingsContent({ filter }: Props) {
  const {
    bookings,
    loading,
    error,
    page,
    totalPages,
    totalElements,
    nextPage,
    previousPage,
    refresh,
  } = useCustomerBookings({ filter });

  if (loading) {
    return (
      <section className="space-y-3" aria-label="Loading bookings">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="animate-pulse rounded-2xl border border-[#174B36] bg-[#071F18]/85 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="h-2 w-16 rounded bg-white/[0.09]" />
                <div className="h-4 w-40 max-w-full rounded bg-white/[0.09]" />
              </div>
              <div className="h-6 w-20 rounded-full bg-white/[0.09]" />
            </div>

            <div className="mt-5 space-y-3">
              <div className="h-3 w-32 rounded bg-white/[0.07]" />
              <div className="h-3 w-40 rounded bg-white/[0.07]" />
            </div>

            <div className="mt-5 h-px bg-white/[0.06]" />
            <div className="mt-3 h-3 w-28 rounded bg-white/[0.07]" />
          </div>
        ))}
      </section>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[#754C43]/60 bg-[#201714]/70 px-5 py-8 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-[#A16B5C]/60 bg-transparent text-[#E9C8BC]">
          <RefreshCw className="h-5 w-5" />
        </div>

        <h3 className="mt-4 text-sm font-bold text-[#F4E9E4]">
          Unable to load bookings
        </h3>

        <p className="mt-2 text-xs leading-5 text-[#C3AFA7]">
          We couldn't retrieve your bookings. Please try again.
        </p>

        <button
          type="button"
          onClick={() => void refresh()}
          className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#A16B5C]/70 bg-transparent px-4 py-2 text-xs font-bold text-[#E9C8BC] transition hover:border-[#D39A86] hover:bg-white/[0.035]"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Try again
        </button>
      </div>
    );
  }

  if (!bookings.length) {
    return (
      <div className="rounded-2xl border border-[#174B36] bg-[#071F18]/85 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#087A55]/75 bg-transparent text-[#39FFC0]">
            <CalendarDays className="h-5 w-5" />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-bold text-[#F4FFF8]">
              {filter === "All"
                ? "Your bookings start here"
                : "No bookings found"}
            </h3>

            <p className="mt-1.5 text-[11px] leading-[1.65] text-[#91B3A0]">
              {filter === "All"
                ? "When you request a professional, your booking details and progress will appear here."
                : `You don't have any ${filter.toLowerCase()} bookings at the moment.`}
            </p>
          </div>
        </div>

        <div className="mt-4 flex justify-end border-t border-[#174B36] pt-3">
          <Link
            href="/search"
            className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-[#00E5A0]/65 bg-transparent px-3.5 py-2 text-[11px] font-semibold text-[#39FFC0] transition hover:border-[#39FFC0] hover:bg-[#00E5A0]/[0.05]"
          >
            Find a professional
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  const hasPreviousPage = page > 0;
  const hasNextPage = page + 1 < totalPages;

  return (
    <section className="min-w-0 space-y-3">
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#39FFC0]">
            Your activity
          </p>

          <h2 className="mt-1 text-base font-bold text-[#F4FFF8]">
            Booking requests
          </h2>

          <p className="mt-1 text-[10px] text-[#91B3A0]">
            {totalElements} booking{totalElements === 1 ? "" : "s"} found
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refresh()}
          aria-label="Refresh bookings"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#087A55]/70 bg-transparent text-[#39FFC0] transition hover:border-[#39FFC0] hover:bg-[#00E5A0]/[0.05]"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-3 2xl:grid-cols-2">
        {bookings.map((booking) => (
          <CustomerBookingCard key={booking.id} booking={booking} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#174B36] bg-[#071F18]/85 p-2.5">
          <button
            type="button"
            onClick={previousPage}
            disabled={!hasPreviousPage}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-transparent bg-transparent px-3 py-2 text-[10px] font-semibold text-[#B8D9C7] transition hover:border-[#087A55]/70 hover:text-[#F4FFF8] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Previous
          </button>

          <span className="text-[10px] font-semibold text-[#A8C8B7]">
            Page {page + 1} of {totalPages}
          </span>

          <button
            type="button"
            onClick={nextPage}
            disabled={!hasNextPage}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-transparent bg-transparent px-3 py-2 text-[10px] font-semibold text-[#B8D9C7] transition hover:border-[#087A55]/70 hover:text-[#F4FFF8] disabled:cursor-not-allowed disabled:opacity-30"
          >
            Next
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
