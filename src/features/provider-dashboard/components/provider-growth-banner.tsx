"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, TrendingUp } from "lucide-react";

export default function ProviderGrowthBanner() {
  return (
    <section className="relative isolate overflow-hidden rounded-[24px] border border-[#285B43] bg-[linear-gradient(135deg,#103C2D_0%,#0B3024_55%,#08251C_100%)] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.14)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#75BD91]/[0.09] blur-[60px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-8 h-44 w-44 rounded-full border-[18px] border-[#75BD91]/[0.07]"
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#47795A] bg-[#174331] px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#B5D8BE]">
            <TrendingUp size={12} />
            Business growth
          </span>

          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#3B7050] bg-[#174331] text-[#A8CEB2]">
            <ArrowUpRight size={16} />
          </span>
        </div>

        <div className="mt-4 max-w-[285px]">
          <h2 className="text-[20px] font-bold leading-[1.2] tracking-[-0.6px] text-[#F0F5F0]">
            Turn great work into{" "}
            <span className="italic text-[#A9DDB9]">more bookings.</span>
          </h2>

          <p className="mt-2 text-[11px] leading-[1.7] text-[#B4CDBB]">
            Showcase your expertise, improve your services and give customers
            more reasons to choose you.
          </p>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-[15px] border border-white/[0.065] bg-[#061F18]/45 px-3 py-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#173D2D] text-[#A5CDAF]">
            <TrendingUp size={17} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-[#E7F0E8]">
              Grow your presence
            </p>

            <p className="mt-0.5 text-[10px] text-[#9CB9A6]">
              Make your profile stand out
            </p>
          </div>

          <ArrowUpRight size={16} className="shrink-0 text-[#8DB89A]" />
        </div>

        <Link
          href="/providers/services"
          className="mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#4C8D68] bg-[#1B5A40] px-4 text-[11px] font-semibold text-[#EAF3EB] transition hover:bg-[#226A4A] active:scale-[0.98]"
        >
          Manage services
          <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
