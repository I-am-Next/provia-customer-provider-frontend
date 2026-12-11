"use client";

import { useMemo } from "react";

import { useCurrentUser } from "@/features/home/hooks/use-current-user";
import { useProviderJobs } from "@/features/provider-jobs/hooks/use-provider-jobs";
import { useProviderFinancialSummary } from "@/features/provider-earnings/hooks/use-provider-financial-summary";

import ProviderDashboardHeader from "./components/provider-dashboard-header";
import ProviderAvailabilityCard from "./components/provider-availability-card";
import ProviderDashboardStats from "./components/provider-dashboard-stats";
import ProviderBookingRequests from "./components/provider-booking-requests";
import { ProviderQuickActions } from "./components/provider-quick-actions";
import ProviderGrowthBanner from "./components/provider-growth-banner";

const activeStatuses = [
  "QUOTE_SENT",
  "QUOTE_ACCEPTED",
  "PAYMENT_COMPLETED",
  "MATERIALS_RELEASED",
  "IN_PROGRESS",
  "COMPLETED",
] as const;

const completedStatuses = ["COMPLETION_CONFIRMED"] as const;

export function ProviderDashboard() {
  const { data: user, isLoading: userLoading } = useCurrentUser();

  const {
    jobs,
    loading: jobsLoading,
    error: jobsError,
    actionLoading,
    refresh,
    acceptBooking,
    rejectBooking,
  } = useProviderJobs();

  const {
    data: financialSummary,
    isLoading: financialLoading,
    isError: financialError,
  } = useProviderFinancialSummary();

  const stats = useMemo(
    () => ({
      requests: jobs.filter((job) => job.status === "REQUESTED").length,

      active: jobs.filter((job) =>
        activeStatuses.includes(job.status as (typeof activeStatuses)[number]),
      ).length,

      completed: jobs.filter((job) =>
        completedStatuses.includes(
          job.status as (typeof completedStatuses)[number],
        ),
      ).length,
    }),
    [jobs],
  );

  const firstName = user?.firstName?.trim() || "";
  const location = [user?.city, user?.state].filter(Boolean).join(", ");

  const pendingEarnings = financialError
    ? null
    : (financialSummary?.wallet.pendingBalance ?? null);

  const newRequests = useMemo(
    () =>
      jobs
        .filter((job) => job.status === "REQUESTED")
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )
        .slice(0, 1),
    [jobs],
  );

  return (
    <div
      className="
      mx-auto w-full max-w-[480px]
      px-4 pb-8 pt-2
      sm:px-5
    "
    >
      <ProviderDashboardHeader
        firstName={firstName}
        location={location}
        loading={userLoading}
      />

      <div className="mt-6 space-y-6">
        <ProviderAvailabilityCard />

        {jobsError ? (
          <section
            role="alert"
            className="
              rounded-[22px] border border-red-400/20
              bg-[#241514] p-4
            "
          >
            <p className="text-sm font-bold text-white">
              Unable to load booking information
            </p>

            <p className="mt-1.5 text-xs leading-5 text-[#C7A9A5]">
              Your job statistics and booking requests are temporarily
              unavailable.
            </p>

            <button
              type="button"
              onClick={() => void refresh()}
              className="
                mt-3 rounded-full bg-[#00D995]/10
                px-4 py-2 text-xs font-bold text-[#55E8B3]
                transition hover:bg-[#00D995]/20
              "
            >
              Try again
            </button>
          </section>
        ) : (
          <>
            <ProviderDashboardStats
              requests={stats.requests}
              activeJobs={stats.active}
              completedJobs={stats.completed}
              pendingEarnings={pendingEarnings}
              loading={jobsLoading || financialLoading}
            />

            <ProviderBookingRequests
              bookings={newRequests}
              loading={jobsLoading}
              actionLoading={actionLoading}
              onAccept={acceptBooking}
              onReject={rejectBooking}
            />
          </>
        )}

        <ProviderQuickActions />

        <ProviderGrowthBanner />
      </div>
    </div>
  );
}
