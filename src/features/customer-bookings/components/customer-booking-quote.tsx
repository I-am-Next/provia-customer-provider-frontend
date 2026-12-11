"use client";

import type { BookingQuote } from "@/api/types/booking";

type Props = {
  quote: BookingQuote;
  loading?: boolean;

  onAccept?: () => void;
  onReject?: () => void;
};

const formatter = new Intl.NumberFormat("en-NG");

export default function CustomerBookingQuote({
  quote,
  loading = false,
  onAccept,
  onReject,
}: Props) {
  const total = quote.labourAmount + quote.materialsAmount + quote.serviceFee;

  return (
    <section
      className="
        mt-8
        rounded-[34px]
        border
        border-emerald-500/20
        bg-gradient-to-br
        from-[#101827]
        via-[#131d2b]
        to-[#172333]
        p-8
      "
    >
      <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">
        Provider Quotation
      </p>

      <h3 className="mt-3 text-3xl font-black text-white">Review Quote</h3>

      <div className="mt-8 space-y-5">
        <Row label="Labour" value={quote.labourAmount} />

        <Row label="Materials" value={quote.materialsAmount} />

        <Row label="Service Fee" value={quote.serviceFee} />

        <div className="border-t border-white/10" />

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-white">Total</span>

          <span className="text-4xl font-black text-emerald-400">
            ₦{formatter.format(total)}
          </span>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <p className="text-xs uppercase tracking-widest text-emerald-400">
          Estimated Duration
        </p>

        <p className="mt-3 text-xl font-semibold text-white">
          {quote.estimatedDurationDays} Day
          {quote.estimatedDurationDays > 1 ? "s" : ""}
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <p className="text-xs uppercase tracking-widest text-emerald-400">
          Provider Notes
        </p>

        <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-300">
          {quote.description}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-5">
        <button
          type="button"
          disabled={loading}
          onClick={onReject}
          className="
            rounded-2xl
            border
            border-red-500/20
            bg-red-500/10
            py-4
            font-semibold
            text-red-400
            transition
            hover:bg-red-500/20
            disabled:opacity-50
          "
        >
          Reject Quote
        </button>

        <button
          type="button"
          disabled={loading}
          onClick={onAccept}
          className="
            rounded-2xl
            bg-emerald-400
            py-4
            font-semibold
            text-[#081018]
            transition
            hover:bg-emerald-300
            disabled:opacity-50
          "
        >
          Accept Quote
        </button>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-300">{label}</span>

      <span className="font-semibold text-white">
        ₦{formatter.format(value)}
      </span>
    </div>
  );
}
