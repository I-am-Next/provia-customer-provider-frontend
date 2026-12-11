"use client";

import { ArrowLeft, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";

type Props = {
  totalJobs: number;
  search: string;
  onSearchChange: (value: string) => void;
};

export default function ProviderJobsHeader({
  totalJobs,
  search,
  onSearchChange,
}: Props) {
  const router = useRouter();

  return (
    <section className="pt-5">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1B4A3B] bg-[#0C3025] text-[#A9CDB8] transition hover:bg-[#123A2C]"
        >
          <ArrowLeft size={19} strokeWidth={1.8} />
        </button>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#83B99D]">
            Provider account
          </p>

          <div className="mt-1 flex items-center justify-between gap-2">
            <h1 className="text-[27px] font-bold leading-tight tracking-[-0.045em] text-[#F0F5F0]">
              My Jobs
            </h1>

            <span className="shrink-0 rounded-full border border-[#245541] bg-[#103729] px-2.5 py-1 text-[10px] font-semibold text-[#A9CDB8]">
              {totalJobs} {totalJobs === 1 ? "job" : "jobs"}
            </span>
          </div>

          <p className="mt-0.5 text-[12px] text-[#91ADA0]">
            Manage your bookings and service jobs.
          </p>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex h-11 items-center gap-2.5 rounded-2xl border border-[#1B493B] bg-[#09271F] px-3.5 transition focus-within:border-[#39775B]">
          <Search size={17} className="shrink-0 text-[#91ADA0]" />

          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search jobs or booking ID..."
            aria-label="Search provider jobs"
            className="min-w-0 flex-1 bg-transparent text-[12px] text-[#EAF1EB] outline-none placeholder:text-[#779487]"
          />

          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#91ADA0] transition hover:bg-white/[0.06] hover:text-white"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
