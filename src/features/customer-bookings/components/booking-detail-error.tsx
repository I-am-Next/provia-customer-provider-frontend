"use client";

import { AlertCircle, RefreshCw } from "lucide-react";

type Props = {
  message: string;
  onRetry: () => void;
};

export default function BookingDetailError({ message, onRetry }: Props) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-[#06121f] px-5 py-12 font-[var(--font-outfit)]">
      <section className="w-full max-w-md rounded-[28px] border border-white/10 bg-white/[0.03] p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-400/10 text-red-400">
          <AlertCircle size={28} />
        </div>

        <h1 className="mt-5 text-xl font-bold text-white">
          Booking unavailable
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-400">{message}</p>

        <button
          type="button"
          onClick={onRetry}
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-[#06121f] transition hover:bg-emerald-300"
        >
          <RefreshCw size={16} />
          Try again
        </button>
      </section>
    </main>
  );
}
