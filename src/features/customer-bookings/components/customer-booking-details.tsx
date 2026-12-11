"use client";

import { MapPin, UserRound } from "lucide-react";

import type { Booking } from "@/api/types/booking";

import CustomerBookingActions from "./customer-booking-actions";
import CustomerBookingTimeline from "./customer-booking-timeline";
import CustomerPaymentCard from "./customer-payment-card";
import CustomerProviderRatingSummary from "./customer-provider-rating-summary";
import CustomerQuoteSummary from "./customer-quote-summary";
import CustomerRatingCard from "./customer-rating-card";

import { useBookingPayment } from "../hooks/use-booking-payment";
import { useBookingQuote } from "../hooks/use-booking-quote";
import { useProviderRatings } from "../hooks/use-provider-ratings";
import { useRating } from "../hooks/use-rating";

type Props = {
  booking: Booking;
  loading?: boolean;
  onAcceptQuote?: (bookingId: string) => void | Promise<void>;
  onRejectQuote?: (bookingId: string) => void | Promise<void>;
  onConfirmCompletion?: (bookingId: string) => void | Promise<void>;
};

export default function CustomerBookingDetails({
  booking,
  loading = false,
  onAcceptQuote,
  onRejectQuote,
  onConfirmCompletion,
}: Props) {
  const { quote, loading: quoteLoading } = useBookingQuote(booking.id);

  const {
    payment,
    loading: paymentLoading,
    actionLoading: paymentActionLoading,
    pay,
  } = useBookingPayment({
    bookingId: booking.id,
  });

  const ratingEnabled = booking.status === "COMPLETION_CONFIRMED";

  const {
    rating,
    loading: ratingLoading,
    actionLoading: ratingActionLoading,
    error: ratingError,
    createRating,
    updateRating,
    deleteRating,
  } = useRating({
    bookingId: booking.id,
    enabled: ratingEnabled,
  });

  const {
    summary: providerRatingSummary,
    loading: providerRatingLoading,
    error: providerRatingError,
  } = useProviderRatings({
    providerId: booking.providerUserId,
    enabled: Boolean(booking.providerUserId),
  });

  async function handleCreateRating(score: number, comment: string) {
    return createRating({ score, comment });
  }

  async function handleUpdateRating(score: number, comment: string) {
    return updateRating({ score, comment });
  }

  const location = [
    booking.address.city,
    booking.address.state,
    booking.address.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="space-y-5">
      {/* Provider information */}
      <section className="rounded-[26px] border border-[#234B39] bg-[#0B211A] p-5 sm:p-6">
        <SectionHeading
          eyebrow="Your provider"
          title="Who is handling your booking?"
        />

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <InfoTile
            icon={<UserRound size={17} />}
            label="Provider account"
            value={booking.providerUserId || "Not assigned yet"}
          />

          <InfoTile
            icon={<MapPin size={17} />}
            label="Service area"
            value={location || "Location unavailable"}
          />
        </div>

        {providerRatingSummary && (
          <CustomerProviderRatingSummary
            averageRating={providerRatingSummary.averageRating}
            totalRatings={providerRatingSummary.totalRatings}
            loading={providerRatingLoading}
            error={providerRatingError}
          />
        )}

        {!providerRatingSummary && providerRatingLoading && (
          <CustomerProviderRatingSummary
            averageRating={0}
            totalRatings={0}
            loading
          />
        )}

        {!providerRatingSummary &&
          !providerRatingLoading &&
          providerRatingError && (
            <CustomerProviderRatingSummary
              averageRating={0}
              totalRatings={0}
              error={providerRatingError}
            />
          )}
      </section>

      {/* Quotation */}
      {quoteLoading ? (
        <div className="rounded-[26px] border border-[#234B39] bg-[#0B211A] p-5 text-sm text-[#9DB9A8]">
          Loading quotation...
        </div>
      ) : quote ? (
        <CustomerQuoteSummary quote={quote} />
      ) : null}

      {/* Payment */}
      {quote && (
        <CustomerPaymentCard
          bookingAmount={quote.totalAmount}
          bookingStatus={booking.status}
          payment={payment}
          loading={paymentLoading}
          actionLoading={paymentActionLoading}
          onPay={pay}
        />
      )}

      {/* Booking progress */}
      <CustomerBookingTimeline bookingStatus={booking.status} />

      {/* Customer rating */}
      {ratingEnabled && (
        <CustomerRatingCard
          rating={rating}
          loading={ratingLoading}
          actionLoading={ratingActionLoading}
          error={ratingError}
          onCreate={handleCreateRating}
          onUpdate={handleUpdateRating}
          onDelete={deleteRating}
        />
      )}

      {/* Available actions */}
      <section className="rounded-[26px] border border-[#234B39] bg-[#0B211A] p-5 sm:p-6">
        <SectionHeading eyebrow="Next step" title="Booking actions" />

        <div className="mt-4">
          <CustomerBookingActions
            bookingId={booking.id}
            status={booking.status}
            loading={loading}
            onAcceptQuote={onAcceptQuote}
            onRejectQuote={onRejectQuote}
            onConfirmCompletion={onConfirmCompletion}
          />
        </div>
      </section>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#86B69A]">
        {eyebrow}
      </p>

      <h3 className="mt-1 text-lg font-bold text-[#EDF4EF]">{title}</h3>
    </div>
  );
}

function InfoTile({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-[#234B39] bg-[#0E2A20] p-4">
      <div className="flex items-center gap-2 text-[#8FB9A0]">
        {icon}

        <span className="text-[10px] font-bold uppercase tracking-[0.13em]">
          {label}
        </span>
      </div>

      <p className="mt-2 break-words text-sm font-semibold leading-6 text-[#E4EEE7]">
        {value}
      </p>
    </div>
  );
}
