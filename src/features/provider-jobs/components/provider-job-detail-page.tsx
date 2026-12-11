"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, AlertCircle, RefreshCw } from "lucide-react";

import { bookingService } from "@/api/services/booking.service";
import type { Booking } from "@/api/types/booking";
import ProviderJobDetails from "./provider-job-details";

type Props = {
  bookingId: string;
};

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

export default function ProviderJobDetailPage({ bookingId }: Props) {
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const loadBooking = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await bookingService.getProviderJob(bookingId);
      setBooking(result);
    } catch (loadError) {
      console.error("Failed to load provider booking:", loadError);
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  }, [bookingId]);

  useEffect(() => {
    void loadBooking();
  }, [loadBooking]);

  const executeAction = useCallback(
    async (
      action: () => Promise<unknown>,
      successText: string,
    ): Promise<void> => {
      if (actionLoading) return;

      try {
        setActionLoading(true);
        setActionError(null);
        setSuccessMessage(null);

        await action();

        setSuccessMessage(successText);

        try {
          const updatedBooking = await bookingService.getProviderJob(bookingId);

          setBooking(updatedBooking);
        } catch (refreshError) {
          console.error(
            "Action succeeded, but refreshing booking failed:",
            refreshError,
          );
        }
      } catch (actionFailure) {
        console.error("Provider booking action failed:", actionFailure);
        setActionError(getErrorMessage(actionFailure));
      } finally {
        setActionLoading(false);
      }
    },
    [actionLoading, bookingId],
  );

  const handleRequestMaterials = useCallback(
    async (id: string) => {
      await executeAction(
        () => bookingService.requestMaterialsRelease(id),
        "Materials release request submitted successfully.",
      );
    },
    [executeAction],
  );

  const handleStartWork = useCallback(
    async (id: string) => {
      await executeAction(
        () => bookingService.startJob(id),
        "Work has been marked as started.",
      );
    },
    [executeAction],
  );

  const handleCompleteWork = useCallback(
    async (id: string) => {
      await executeAction(
        () => bookingService.completeJob(id),
        "Work has been marked as completed.",
      );
    },
    [executeAction],
  );

  if (loading) {
    return (
      <div className="px-4 pb-5 pt-5 text-[#EAF2EC] sm:px-6">
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="h-5 w-32 animate-pulse rounded bg-[#143A2B]" />
          <div className="h-64 animate-pulse rounded-[26px] bg-[#0B211A]" />
          <div className="h-52 animate-pulse rounded-[26px] bg-[#0B211A]" />
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="px-4 pb-5 pt-5 text-[#EAF2EC] sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/providers/jobs"
            className="inline-flex items-center gap-2 text-sm text-[#A6CBB1]"
          >
            <ArrowLeft size={16} />
            Back to my jobs
          </Link>

          <section className="mt-5 rounded-[22px] border border-[#75433E]/40 bg-[#2A1917]/50 p-5">
            <AlertCircle size={23} className="text-[#D9A49B]" />

            <h1 className="mt-3 text-base font-bold text-[#F0E8E5]">
              Unable to load this booking
            </h1>

            <p className="mt-2 text-xs leading-5 text-[#C4A39D]">
              {error ?? "The booking could not be found."}
            </p>

            <button
              type="button"
              onClick={() => void loadBooking()}
              className="mt-4 inline-flex h-10 items-center gap-2 rounded-xl bg-[#1A523B] px-4 text-xs font-semibold text-white"
            >
              <RefreshCw size={14} />
              Try again
            </button>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pb-5 pt-4 text-[#EAF2EC] sm:px-6 sm:pt-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/providers/jobs"
          className="mb-4 inline-flex items-center gap-2 text-xs font-semibold text-[#A6CBB1] transition hover:text-white"
        >
          <ArrowLeft size={15} />
          Back to my jobs
        </Link>

        {actionError && (
          <div
            role="alert"
            className="mb-3 rounded-xl border border-[#8A5148]/40 bg-[#2A1917] p-3 text-xs leading-5 text-[#E7B7AE]"
          >
            {actionError}
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="mb-3 rounded-xl border border-[#397253]/50 bg-[#123B29] p-3 text-xs leading-5 text-[#C6E5CE]"
          >
            {successMessage}
          </div>
        )}

        <ProviderJobDetails
          booking={booking}
          loading={actionLoading}
          onRequestMaterials={handleRequestMaterials}
          onStartWork={handleStartWork}
          onCompleteWork={handleCompleteWork}
        />
      </div>
    </div>
  );
}
