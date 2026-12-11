"use client";

import { CalendarDays, Info } from "lucide-react";

export default function ProviderAvailabilityCard() {
  return (
    <section className="rounded-[22px] border border-[#1B4939] bg-[#0A2B21] p-4 shadow-[0_8px_24px_rgba(0,0,0,0.10)]">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#285641] bg-[#153B2D] text-[#A6CBB1]">
          <CalendarDays size={18} strokeWidth={1.8} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-semibold uppercase tracking-[0.19em] text-[#83B99D]">
            Work preferences
          </p>

          <h2 className="mt-1 text-[14px] font-semibold text-[#EAF1EB]">
            Your availability
          </h2>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#665A35] bg-[#332F20] px-2.5 py-1.5 text-[9px] font-semibold text-[#D5BE82]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8A95D]" />
          Not connected
        </span>
      </div>

      <div className="mt-3 flex items-start gap-2.5 rounded-[14px] border border-white/[0.045] bg-[#061F18]/65 px-3 py-2.5">
        <Info size={15} className="mt-0.5 shrink-0 text-[#91B99E]" />

        <p className="text-[10px] leading-[1.65] text-[#A9C0B2]">
          Availability controls aren&apos;t connected yet. Your booking
          availability cannot be changed here.
        </p>
      </div>
    </section>
  );
}
