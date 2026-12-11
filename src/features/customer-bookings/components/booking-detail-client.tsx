"use client";

import { useState } from "react";
import { customerBookingService } from "@/api/services/customer-booking.service";

import BookingAttachments from "./booking-attachments";
import BookingDetailHeader from "./booking-detail-header";
import BookingDetailSummary from "./booking-detail-summary";
import BookingDetailLoading from "./booking-detail-loading";
import BookingDetailError from "./booking-detail-error";
import CustomerBookingDetails from "./customer-booking-details";

import { useCustomerBookingDetail } from "../hooks/use-customer-booking-detail";

type Props = {
  bookingId: string;
};

export default function BookingDetailClient({ bookingId }: Props) {
  const { booking, loading, error, refresh } =
    useCustomerBookingDetail(bookingId);

  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  async function executeAction(
    action: (id: string) => Promise<unknown>,
    id: string,
  ) {
    if (actionLoading) return;

    try {
      setActionLoading(true);
      setActionError(null);

      await action(id);
      await refresh();
    } catch (err) {
      console.error("Booking action failed.", err);

      setActionError(
        err instanceof Error
          ? err.message
          : "The action could not be completed. Please try again.",
      );
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) {
    return <BookingDetailLoading />;
  }

  if (error || !booking) {
    return (
      <BookingDetailError
        message={error ?? "This booking could not be found."}
        onRetry={refresh}
      />
    );
  }

  return (
    <main
      className="
        min-h-screen bg-[#061711]
        px-4 pb-32 pt-5
        font-[var(--font-outfit)]
        text-[#EAF2EC]
        sm:px-6 sm:pb-12 sm:pt-8
      "
    >
      <div className="mx-auto max-w-3xl space-y-5 sm:space-y-6">
        <BookingDetailHeader bookingId={booking.id} />

        {actionError && (
          <div
            role="alert"
            className="
              rounded-2xl border border-[#8A5148]/40
              bg-[#2A1917] p-4 text-sm text-[#E7B7AE]
            "
          >
            {actionError}
          </div>
        )}

        <BookingDetailSummary booking={booking} />

        <CustomerBookingDetails
          booking={booking}
          loading={actionLoading}
          onAcceptQuote={(id) =>
            executeAction(customerBookingService.acceptQuote, id)
          }
          onRejectQuote={(id) =>
            executeAction(customerBookingService.rejectQuote, id)
          }
          onConfirmCompletion={(id) =>
            executeAction(customerBookingService.confirmCompletion, id)
          }
        />

        <BookingAttachments
          bookingId={booking.id}
          mediaAttachmentIds={booking.mediaAttachmentIds ?? []}
        />
      </div>
    </main>
  );
}
