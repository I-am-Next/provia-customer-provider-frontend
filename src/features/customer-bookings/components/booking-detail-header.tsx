"use client";

import { ArrowLeft, ClipboardList } from "lucide-react";
import { useRouter } from "next/navigation";

import CustomerBookingStatusPill from "./customer-booking-status-pill";
import type { BookingStatus } from "@/api/types/booking";

type Props = {
  bookingId: string;
  status?: BookingStatus;
};

export default function BookingDetailHeader({ bookingId, status }: Props) {
  const router = useRouter();

  return (
    <header className="space-y-5">
      <button
        type="button"
        onClick={() => router.push("/customer/bookings")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#9DB9A8] transition hover:text-[#DCE9DF]"
      >
        <ArrowLeft size={17} />
        Back to my bookings
      </button>

      <div className="flex items-start justify-between gap-3 rounded-[26px] border border-[#234B39] bg-gradient-to-br from-[#103629] to-[#09251C] p-5 sm:p-6">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#35654D] bg-[#164532] text-[#A9D1B8]">
            <ClipboardList size={21} />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8FB9A0]">
              Booking hub
            </p>

            <h1 className="mt-1 text-xl font-extrabold tracking-tight text-[#F0F6F1] sm:text-2xl">
              Booking details
            </h1>

            <p className="mt-1 break-all text-[10px] font-medium tracking-wide text-[#91AA9B]">
              REF · {bookingId}
            </p>
          </div>
        </div>

        {status && <CustomerBookingStatusPill status={status} />}
      </div>
    </header>
  );
}
