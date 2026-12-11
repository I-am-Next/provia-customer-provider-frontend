"use client";

import type { BookingStatus } from "@/api/types/booking";

type Props = {
  bookingId: string;
  status: BookingStatus;
  loading?: boolean;
  onAcceptQuote?: (bookingId: string) => void | Promise<void>;
  onRejectQuote?: (bookingId: string) => void | Promise<void>;
  onConfirmCompletion?: (bookingId: string) => void | Promise<void>;
};

export default function CustomerBookingActions({
  bookingId,
  status,
  loading = false,
  onAcceptQuote,
  onRejectQuote,
  onConfirmCompletion,
}: Props) {
  switch (status) {
    case "REQUESTED":
      return (
        <InfoCard
          title="Request submitted"
          description="Your booking request has been sent to the provider. We'll let you know when it is accepted."
        />
      );

    case "AWAITING_QUOTE":
      return (
        <InfoCard
          title="Quotation being prepared"
          description="The provider is reviewing your request and preparing a quotation."
        />
      );

    case "QUOTE_SENT":
      return (
        <div className="space-y-3">
          <InfoCard
            title="Your quotation is ready"
            description="Review the quotation above. Accept it to proceed or reject it if it doesn't meet your needs."
          />

          <div className="grid grid-cols-2 gap-3">
            <ActionButton
              secondary
              onClick={() => onRejectQuote?.(bookingId)}
              disabled={loading || !onRejectQuote}
            >
              {loading ? "Working..." : "Reject quote"}
            </ActionButton>

            <ActionButton
              onClick={() => onAcceptQuote?.(bookingId)}
              disabled={loading || !onAcceptQuote}
            >
              {loading ? "Working..." : "Accept quote"}
            </ActionButton>
          </div>
        </div>
      );

    case "QUOTE_ACCEPTED":
      return (
        <InfoCard
          title="Quote accepted"
          description="Your quotation has been accepted. Complete the payment shown above to allow the work to proceed."
        />
      );

    case "PAYMENT_COMPLETED":
      return (
        <InfoCard
          title="Payment received"
          description="Your payment is confirmed. The provider can now proceed with the materials-release process."
        />
      );

    case "MATERIALS_RELEASED":
      return (
        <InfoCard
          title="Materials advance released"
          description="The approved materials advance has been released. Your provider can proceed with the project."
        />
      );

    case "IN_PROGRESS":
      return (
        <InfoCard
          title="Work in progress"
          description="Your provider is currently carrying out the work."
        />
      );

    case "COMPLETED":
      return (
        <div className="space-y-3">
          <InfoCard
            title="Review the completed work"
            description="Your provider has marked the work as completed. Please inspect it before confirming completion."
          />

          <ActionButton
            onClick={() => onConfirmCompletion?.(bookingId)}
            disabled={loading || !onConfirmCompletion}
          >
            {loading ? "Confirming..." : "Confirm completion"}
          </ActionButton>
        </div>
      );

    case "COMPLETION_CONFIRMED":
      return (
        <InfoCard
          title="Booking completed"
          description="You have confirmed successful completion of this booking."
        />
      );

    case "QUOTE_REJECTED":
      return (
        <InfoCard
          title="Quotation rejected"
          description="The quotation for this booking was rejected."
        />
      );

    case "REJECTED":
      return (
        <InfoCard
          title="Booking rejected"
          description="The provider rejected this booking request."
        />
      );

    case "EXPIRED":
      return (
        <InfoCard
          title="Booking expired"
          description="This booking request has expired."
        />
      );

    case "CANCELLED":
      return (
        <InfoCard
          title="Booking cancelled"
          description="This booking has been cancelled."
        />
      );

    default:
      return null;
  }
}

function ActionButton({
  children,
  onClick,
  disabled,
  secondary = false,
}: React.PropsWithChildren<{
  onClick?: () => void;
  disabled?: boolean;
  secondary?: boolean;
}>) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`w-full rounded-xl border px-4 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${
        secondary
          ? "border-[#345544] bg-[#10271E] text-[#B7CCBE] hover:bg-[#163629]"
          : "border-[#47795C] bg-[#174632] text-[#E5F0E8] hover:bg-[#20563A]"
      }`}
    >
      {children}
    </button>
  );
}

function InfoCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-[#234B39] bg-[#0E2A20] p-4">
      <h4 className="text-sm font-bold text-[#E7F0E9]">{title}</h4>

      <p className="mt-1 text-sm leading-6 text-[#91AA9B]">{description}</p>
    </div>
  );
}
