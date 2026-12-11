"use client";

import { useMemo, useState } from "react";

import type { Booking } from "@/api/types/booking";
import { useProviderJobs } from "./hooks/use-provider-jobs";

import ProviderJobsHeader from "./components/provider-jobs-header";
import ProviderJobFilters, {
  type ProviderJobFilter,
} from "./components/provider-job-filters";
import ProviderJobsContent from "./components/provider-jobs-content";
import ProviderJobQuoteModal, {
  type QuotePayload,
} from "./components/provider-job-quote-modal";

function matchesSearch(booking: Booking, query: string): boolean {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return true;
  }

  const searchableValues = [
    booking.serviceName,
    booking.description,
    booking.address?.city,
    booking.address?.state,
    booking.address?.country,
    booking.id,
  ];

  return searchableValues.some(
    (value) =>
      typeof value === "string" &&
      value.toLowerCase().includes(normalizedQuery),
  );
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "We couldn't submit your quotation. Please try again.";
}

export default function ProviderJobs() {
  const {
    jobs,
    loading,
    error,
    actionLoading,
    refresh,
    acceptBooking,
    rejectBooking,
    submitQuote,
  } = useProviderJobs();

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<ProviderJobFilter>("ALL");

  const [quoteBooking, setQuoteBooking] = useState<Booking | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);

  const searchedJobs = useMemo(
    () => jobs.filter((job) => matchesSearch(job, search)),
    [jobs, search],
  );

  const filterCounts = useMemo(
    () => ({
      ALL: jobs.length,

      REQUESTS: jobs.filter((job) => job.status === "REQUESTED").length,

      ACTIVE: jobs.filter((job) =>
        [
          "AWAITING_QUOTE",
          "QUOTE_SENT",
          "QUOTE_ACCEPTED",
          "PAYMENT_COMPLETED",
          "MATERIALS_RELEASED",
          "IN_PROGRESS",
          "COMPLETED",
        ].includes(job.status),
      ).length,

      COMPLETED: jobs.filter((job) =>
        ["COMPLETED", "COMPLETION_CONFIRMED"].includes(job.status),
      ).length,
    }),
    [jobs],
  );

  const handleRefresh = async (): Promise<void> => {
    await refresh();
  };

  const handleCreateQuote = (booking: Booking) => {
    setQuoteError(null);
    setQuoteBooking(booking);
  };

  const handleSubmitQuote = async (payload: QuotePayload): Promise<void> => {
    if (!quoteBooking || actionLoading) {
      return;
    }

    setQuoteError(null);

    try {
      await submitQuote(quoteBooking.id, payload);

      // The quote POST succeeded.
      // The hook handles refreshing separately.
      setQuoteBooking(null);
      setQuoteError(null);
    } catch (submissionError) {
      // Keep the modal open so the provider can correct or retry.
      setQuoteError(getErrorMessage(submissionError));
    }
  };

  const handleCloseQuote = () => {
    if (actionLoading) {
      return;
    }

    setQuoteBooking(null);
    setQuoteError(null);
  };

  return (
    <main className="mx-auto w-full min-w-0 px-4 pb-8">
      <ProviderJobsHeader
        totalJobs={jobs.length}
        search={search}
        onSearchChange={setSearch}
      />

      <ProviderJobFilters
        activeFilter={activeFilter}
        counts={filterCounts}
        onFilterChange={setActiveFilter}
      />

      <ProviderJobsContent
        jobs={searchedJobs}
        loading={loading}
        error={error !== null}
        actionLoading={actionLoading}
        activeFilter={activeFilter}
        onRefresh={handleRefresh}
        onAccept={acceptBooking}
        onDecline={rejectBooking}
        onCreateQuote={handleCreateQuote}
      />

      <ProviderJobQuoteModal
        open={quoteBooking !== null}
        booking={quoteBooking}
        loading={actionLoading}
        error={quoteError}
        onClose={handleCloseQuote}
        onSubmit={handleSubmitQuote}
      />
    </main>
  );
}
