"use client";

import { ArrowRight, CalendarDays } from "lucide-react";

type Props = {
  onBook: () => void;
  disabled?: boolean;
};

export default function ProviderBookingBar({
  onBook,
  disabled = false,
}: Props) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#174735] bg-[#03140F]/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl">
      <button
        type="button"
        onClick={onBook}
        disabled={disabled}
        className="mx-auto flex h-12 w-full max-w-xl items-center justify-center gap-2 rounded-xl border border-[#20D99B]/70 bg-transparent text-sm font-semibold text-[#8EF2C5] shadow-[0_0_20px_rgba(32,217,155,0.04)] transition hover:border-[#20D99B] hover:bg-[#20D99B]/[0.06] active:bg-[#20D99B]/[0.10] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <CalendarDays size={17} />
        Choose a service to book
        <ArrowRight size={15} />
      </button>
    </div>
  );
}
