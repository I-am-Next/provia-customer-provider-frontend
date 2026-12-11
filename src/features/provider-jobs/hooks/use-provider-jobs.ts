"use client";

import { useCallback, useEffect, useState } from "react";

import { bookingService } from "@/api/services/booking.service";
import type { Booking } from "@/api/types/booking";

type SubmitQuotePayload = {
  labourAmount: number;
  materialsAmount: number;
  description: string;
  estimatedDurationDays: number;
};

export function useProviderJobs() {
  const [jobs, setJobs] = useState<Booking[]>([]);
  const [selectedJob, setSelectedJob] = useState<Booking | null>(null);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<unknown | null>(null);

  // ==========================================
  // Load provider jobs
  // ==========================================

  const loadJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await bookingService.getProviderJobs();

      if (!Array.isArray(data)) {
        throw new Error(
          "Provider jobs could not be loaded because the server returned an invalid response.",
        );
      }

      setJobs(data);

      setSelectedJob((current) => {
        if (data.length === 0) {
          return null;
        }

        if (!current) {
          return data[0];
        }

        return data.find((job) => job.id === current.id) ?? data[0];
      });

      return data;
    } catch (requestError) {
      console.error("Failed to load provider jobs:", requestError);

      setError(requestError);

      throw requestError;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadJobs().catch(() => {
      // Error is stored in state and displayed by the page.
    });
  }, [loadJobs]);

  // ==========================================
  // Perform provider action
  // ==========================================

  const performAction = useCallback(
    async <T>(action: () => Promise<T>): Promise<T> => {
      setActionLoading(true);

      try {
        // The action itself must succeed.
        const result = await action();

        // Refresh is a separate operation.
        // A failed refresh must not turn a successful POST into a failure.
        try {
          await loadJobs();
        } catch (refreshError) {
          console.error(
            "Provider action succeeded, but refreshing jobs failed:",
            refreshError,
          );
        }

        return result;
      } finally {
        setActionLoading(false);
      }
    },
    [loadJobs],
  );

  // ==========================================
  // Provider actions
  // ==========================================

  const acceptBooking = (id: string) =>
    performAction(() => bookingService.acceptJob(id));

  const rejectBooking = (id: string) =>
    performAction(() => bookingService.rejectJob(id));

  const submitQuote = (bookingId: string, quote: SubmitQuotePayload) =>
    performAction(() => bookingService.submitQuote(bookingId, quote));

  const requestMaterialsRelease = (id: string) =>
    performAction(() => bookingService.requestMaterialsRelease(id));

  const startWork = (id: string) =>
    performAction(() => bookingService.startJob(id));

  const completeWork = (id: string) =>
    performAction(() => bookingService.completeJob(id));

  const requestWithdrawal = (id: string) =>
    performAction(() => bookingService.requestWithdrawal(id));

  return {
    jobs,
    loading,
    actionLoading,
    error,

    selectedJob,
    setSelectedJob,

    refresh: loadJobs,

    acceptBooking,
    rejectBooking,
    submitQuote,
    requestMaterialsRelease,
    startWork,
    completeWork,
    requestWithdrawal,
  };
}
