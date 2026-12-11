"use client";

import { CalendarDays } from "lucide-react";

export default function CustomerBookingsHeader() {
  return (
    <header className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#39FFC0]">
          Customer dashboard
        </p>

        <h1 className="mt-2 text-[27px] font-extrabold leading-tight tracking-[-0.045em] text-[#F4FFF8] sm:text-[32px] lg:text-[40px]">
          My Bookings
        </h1>

        <p className="mt-1.5 text-[11px] text-[#A8C8B7] sm:text-xs">
          Manage and track your service requests.
        </p>
      </div>

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#087A55]/75 bg-transparent text-[#39FFC0] sm:h-14 sm:w-14">
        <CalendarDays className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.7} />
      </div>
    </header>
  );
}
