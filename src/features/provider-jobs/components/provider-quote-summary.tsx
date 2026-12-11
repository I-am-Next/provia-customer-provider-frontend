"use client";

import type { BookingQuote } from "@/api/types/booking";

type Props = {
  quote: BookingQuote;
};

function money(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ProviderQuoteSummary({ quote }: Props) {
  return (
    <section
      className="
        mt-10
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-6
      "
    >
      <h3 className="text-xl font-bold text-white">Quote Summary</h3>

      <div className="mt-6 space-y-4">
        <Row label="Labour" value={money(quote.labourAmount)} />

        <Row label="Materials" value={money(quote.materialsAmount)} />

        <Row label="Service Fee" value={money(quote.serviceFee)} />

        <div className="border-t border-white/10 pt-4">
          <Row label="Total" value={money(quote.totalAmount)} bold />
        </div>

        <Row
          label="Estimated Duration"
          value={`${quote.estimatedDurationDays} day${
            quote.estimatedDurationDays > 1 ? "s" : ""
          }`}
        />
      </div>

      <div className="mt-8">
        <p className="text-sm uppercase tracking-widest text-slate-400">
          Description
        </p>

        <p className="mt-3 leading-7 text-slate-300">{quote.description}</p>
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  bold = false,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-400">{label}</span>

      <span className={bold ? "font-bold text-white" : "text-white"}>
        {value}
      </span>
    </div>
  );
}
