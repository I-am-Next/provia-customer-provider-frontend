"use client";

import { FileText, Clock3 } from "lucide-react";

import type { BookingQuote } from "@/api/types/booking";

type Props = {
  quote: BookingQuote;
};

const money = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export default function CustomerQuoteSummary({ quote }: Props) {
  return (
    <section className="rounded-[26px] border border-[#315B45] bg-gradient-to-br from-[#103629] to-[#0A241B] p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B6D52] bg-[#174632] text-[#B7D7C1]">
          <FileText size={19} />
        </span>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#91BEA1]">
            Provider quote
          </p>

          <h3 className="text-lg font-bold text-[#F0F6F1]">
            Quotation breakdown
          </h3>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <Row label="Labour" value={money.format(quote.labourAmount)} />

        <Row label="Materials" value={money.format(quote.materialsAmount)} />

        <Row label="Service fee" value={money.format(quote.serviceFee)} />
      </div>

      <div className="my-4 border-t border-[#315B45]" />

      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs text-[#A5C0AE]">Total quotation</p>

          <p className="mt-1 text-2xl font-extrabold tracking-tight text-[#F0F6F1]">
            {money.format(quote.totalAmount)}
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-[#A5C0AE]">
          <Clock3 size={14} />
          {quote.estimatedDurationDays} day
          {quote.estimatedDurationDays === 1 ? "" : "s"}
        </div>
      </div>

      {quote.description && (
        <div className="mt-5 rounded-2xl border border-[#315B45] bg-[#09251C]/70 p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#91BEA1]">
            Provider notes
          </p>

          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#C1D2C7]">
            {quote.description}
          </p>
        </div>
      )}
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-[#A5C0AE]">{label}</span>

      <span className="font-semibold text-[#E8F1EA]">{value}</span>
    </div>
  );
}
