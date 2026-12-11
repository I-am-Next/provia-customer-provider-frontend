"use client";

import {
  AlertCircle,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  RefreshCw,
} from "lucide-react";

import type { Booking } from "@/api/types/booking";
import ProviderJobCard from "./provider-job-card";
import type { ProviderJobFilter } from "./provider-job-filters";

type Props = {
  jobs: Booking[];
  loading: boolean;
  error: boolean;
  actionLoading: boolean;
  activeFilter: ProviderJobFilter;

  onRefresh: () => void | Promise<unknown>;
  onAccept: (id: string) => void | Promise<unknown>;
  onDecline: (id: string) => void | Promise<unknown>;
  onCreateQuote: (booking: Booking) => void;
};

const COMPLETED_STATUSES = ["COMPLETED", "COMPLETION_CONFIRMED"];

const ACTIVE_STATUSES = [
  "AWAITING_QUOTE",
  "QUOTE_SENT",
  "QUOTE_ACCEPTED",
  "PAYMENT_COMPLETED",
  "MATERIALS_RELEASED",
  "IN_PROGRESS",
  "COMPLETED",
];

function isUpcoming(booking: Booking) {
  const scheduledTime = new Date(booking.scheduledStart).getTime();

  return Number.isFinite(scheduledTime) && scheduledTime > Date.now();
}

export default function ProviderJobsContent({
  jobs,
  loading,
  error,
  actionLoading,
  activeFilter,
  onRefresh,
  onAccept,
  onDecline,
  onCreateQuote,
}: Props) {
  const completed = jobs.filter((job) =>
    COMPLETED_STATUSES.includes(job.status),
  );

  const active = jobs.filter((job) => ACTIVE_STATUSES.includes(job.status));

  const upcoming = jobs.filter(isUpcoming);

  const filteredJobs = jobs.filter((job) => {
    switch (activeFilter) {
      case "REQUESTS":
        return job.status === "REQUESTED";

      case "ACTIVE":
        return ACTIVE_STATUSES.includes(job.status);

      case "COMPLETED":
        return COMPLETED_STATUSES.includes(job.status);

      default:
        return true;
    }
  });

  const sectionTitle = {
    ALL: "All jobs",
    REQUESTS: "New requests",
    ACTIVE: "Active jobs",
    COMPLETED: "Completed jobs",
  }[activeFilter];

  if (loading) {
    return (
      <section className="mt-4 space-y-4">
        <div className="grid grid-cols-2 gap-2.5">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-[76px] animate-pulse rounded-[19px] border border-[#194436] bg-[#09271F]"
            />
          ))}
        </div>

        {[1, 2].map((item) => (
          <div
            key={item}
            className="h-44 animate-pulse rounded-[23px] border border-[#194436] bg-[#09271F]"
          />
        ))}
      </section>
    );
  }

  if (error) {
    return (
      <section className="mt-4 flex min-h-64 flex-col items-center justify-center rounded-[23px] border border-[#75433E]/30 bg-[#351F20]/30 px-6 text-center">
        <AlertCircle size={25} className="text-[#D9A49B]" />

        <h2 className="mt-3 text-sm font-semibold text-[#F0E8E5]">
          Unable to load your jobs
        </h2>

        <p className="mt-1.5 text-xs leading-5 text-[#B99A95]">
          Check your connection and try again.
        </p>

        <button
          type="button"
          onClick={() => void onRefresh()}
          className="mt-4 inline-flex h-9 items-center gap-2 rounded-xl border border-white/[0.10] px-3.5 text-xs font-semibold text-[#E8EDE8] transition hover:bg-white/[0.06]"
        >
          <RefreshCw size={14} />
          Try again
        </button>
      </section>
    );
  }

  return (
    <section className="mt-4">
      <div className="grid grid-cols-2 gap-2.5">
        <StatCard
          icon={<BriefcaseBusiness size={17} />}
          value={jobs.length}
          label="All jobs"
        />

        <StatCard
          icon={<Clock3 size={17} />}
          value={active.length}
          label="Active"
        />

        <StatCard
          icon={<CheckCircle2 size={17} />}
          value={completed.length}
          label="Completed"
        />

        <StatCard
          icon={<CalendarDays size={17} />}
          value={upcoming.length}
          label="Upcoming"
        />
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[16px] font-semibold tracking-[-0.025em] text-[#EAF1EB]">
            {sectionTitle}
          </h2>

          <p className="mt-0.5 text-[11px] text-[#8FA99A]">
            {filteredJobs.length}{" "}
            {filteredJobs.length === 1 ? "booking" : "bookings"}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void onRefresh()}
          disabled={actionLoading}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#1B493B] bg-[#0B2C22] text-[#A5C7B2] transition hover:bg-[#123A2C] disabled:opacity-50"
          aria-label="Refresh jobs"
        >
          <RefreshCw
            size={15}
            className={actionLoading ? "animate-spin" : ""}
          />
        </button>
      </div>

      {filteredJobs.length === 0 ? (
        <div className="mt-3 flex min-h-52 flex-col items-center justify-center rounded-[22px] border border-dashed border-[#24513F] bg-[#09271F]/55 px-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#153B2D] text-[#A4C6B0]">
            <BriefcaseBusiness size={19} />
          </div>

          <h3 className="mt-3 text-sm font-semibold text-[#E8F0E9]">
            {activeFilter === "REQUESTS"
              ? "No new requests"
              : activeFilter === "ACTIVE"
                ? "No active jobs"
                : activeFilter === "COMPLETED"
                  ? "No completed jobs"
                  : "No jobs yet"}
          </h3>

          <p className="mt-1.5 max-w-xs text-xs leading-5 text-[#8FA99A]">
            {activeFilter === "REQUESTS"
              ? "New customer booking requests will appear here."
              : "Your bookings will appear here as customers engage your services."}
          </p>
        </div>
      ) : (
        <div className="mt-3 space-y-3">
          {filteredJobs.map((job) => (
            <ProviderJobCard
              key={job.id}
              booking={job}
              loading={actionLoading}
              onAccept={onAccept}
              onDecline={onDecline}
              onCreateQuote={onCreateQuote}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-[19px] border border-[#194436] bg-[#09271F] px-3.5 py-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#153A2D] text-[#A4C6B0]">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-[19px] font-bold leading-tight tabular-nums text-[#EDF3ED]">
          {value}
        </p>

        <p className="mt-0.5 truncate text-[10px] font-medium text-[#91AA9C]">
          {label}
        </p>
      </div>
    </div>
  );
}
