"use client";

import type { BookingStatus } from "@/api/types/booking";

type Props = {
  bookingId: string;
  status: BookingStatus;
  loading?: boolean;

  onAccept?: (bookingId: string) => void | Promise<void>;
  onDecline?: (bookingId: string) => void | Promise<void>;
  onSubmitQuote?: () => void;
  onRequestMaterials?: (bookingId: string) => void | Promise<void>;
  onStartWork?: (bookingId: string) => void | Promise<void>;
  onCompleteWork?: (bookingId: string) => void | Promise<void>;
};

export default function ProviderJobActions({
  bookingId,
  status,
  loading = false,
  onAccept,
  onDecline,
  onSubmitQuote,
  onRequestMaterials,
  onStartWork,
  onCompleteWork,
}: Props) {
  switch (status) {
    case "REQUESTED":
      return (
        <DoubleButton
          primary="Accept Booking"
          secondary="Reject Booking"
          loading={loading}
          onPrimary={() => onAccept?.(bookingId)}
          onSecondary={() => onDecline?.(bookingId)}
        />
      );

    case "AWAITING_QUOTE":
      return (
        <SingleButton
          label="Create Quotation"
          color="cyan"
          loading={loading}
          onClick={onSubmitQuote}
        />
      );

    case "QUOTE_SENT":
      return (
        <InfoCard
          title="Waiting for Customer"
          description="Your quotation has been submitted. Waiting for the customer's decision."
        />
      );

    case "QUOTE_ACCEPTED":
      return (
        <InfoCard
          title="Quotation Accepted"
          description="The customer has accepted your quotation. Waiting for payment confirmation before you request materials release."
        />
      );

    case "PAYMENT_COMPLETED":
      return (
        <ActionPanel
          title="Payment secured"
          description="The customer's payment has been received. You can now request the materials funds to be released from escrow."
        >
          <SingleButton
            label="Request Materials Release"
            color="emerald"
            loading={loading}
            onClick={() => onRequestMaterials?.(bookingId)}
          />
        </ActionPanel>
      );

    case "MATERIALS_RELEASED":
      return (
        <ActionPanel
          title="Materials funds released"
          description="The materials-release stage is complete. You can now begin the work."
        >
          <SingleButton
            label="Start Work"
            color="cyan"
            loading={loading}
            onClick={() => onStartWork?.(bookingId)}
          />
        </ActionPanel>
      );

    case "IN_PROGRESS":
      return (
        <SingleButton
          label="Mark Work Complete"
          color="emerald"
          loading={loading}
          onClick={() => onCompleteWork?.(bookingId)}
        />
      );

    case "COMPLETED":
      return (
        <InfoCard
          title="Waiting for Customer"
          description="The work has been marked as complete. Waiting for the customer to confirm completion."
        />
      );

    case "COMPLETION_CONFIRMED":
      return (
        <InfoCard
          title="Booking Completed"
          description="The customer has confirmed completion."
        />
      );

    case "QUOTE_REJECTED":
      return (
        <InfoCard
          title="Quotation Rejected"
          description="The customer rejected your quotation."
        />
      );

    case "REJECTED":
      return (
        <InfoCard
          title="Booking Rejected"
          description="This booking was rejected."
        />
      );

    case "CANCELLED":
      return (
        <InfoCard
          title="Booking Cancelled"
          description="This booking was cancelled."
        />
      );

    default:
      return null;
  }
}

function SingleButton({
  label,
  color,
  loading,
  onClick,
}: {
  label: string;
  color: "emerald" | "cyan";
  loading?: boolean;
  onClick?: () => void;
}) {
  const styles = {
    emerald: "bg-[#2E8054] text-white hover:bg-[#399664] active:scale-[0.98]",
    cyan: "bg-[#367D86] text-white hover:bg-[#43929B] active:scale-[0.98]",
  };

  return (
    <button
      type="button"
      disabled={loading || !onClick}
      onClick={onClick}
      className={`w-full rounded-xl py-3.5 text-sm font-bold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${styles[color]}`}
    >
      {loading ? "Processing..." : label}
    </button>
  );
}

function DoubleButton({
  primary,
  secondary,
  loading,
  onPrimary,
  onSecondary,
}: {
  primary: string;
  secondary: string;
  loading?: boolean;
  onPrimary?: () => void;
  onSecondary?: () => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        disabled={loading}
        onClick={onSecondary}
        className="rounded-xl border border-red-500/20 bg-red-500/10 py-3.5 text-sm font-semibold text-red-300 transition hover:bg-red-500/20 disabled:opacity-60"
      >
        {loading ? "Processing..." : secondary}
      </button>

      <button
        type="button"
        disabled={loading}
        onClick={onPrimary}
        className="rounded-xl bg-[#2E8054] py-3.5 text-sm font-semibold text-white transition hover:bg-[#399664] disabled:opacity-60"
      >
        {loading ? "Processing..." : primary}
      </button>
    </div>
  );
}

function ActionPanel({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#285541] bg-[#0D3023] p-4">
      <h3 className="text-sm font-bold text-[#EAF2EC]">{title}</h3>

      <p className="mt-1.5 text-xs leading-5 text-[#A5BDAA]">{description}</p>

      <div className="mt-4">{children}</div>
    </div>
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
    <div className="rounded-2xl border border-[#285541] bg-[#0D3023] p-4">
      <h3 className="text-sm font-bold text-[#EAF2EC]">{title}</h3>

      <p className="mt-1.5 text-xs leading-5 text-[#A5BDAA]">{description}</p>
    </div>
  );
}
