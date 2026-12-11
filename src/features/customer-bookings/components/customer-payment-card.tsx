"use client";

import {
  CreditCard,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Hammer,
} from "lucide-react";

import type { BookingStatus } from "@/api/types/booking";
import type { Payment } from "@/api/types/payment";

type Props = {
  bookingAmount: number;
  bookingStatus: BookingStatus;
  payment: Payment | null;
  loading?: boolean;
  actionLoading?: boolean;
  onPay?: () => void | Promise<void>;
};

const money = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

export default function CustomerPaymentCard({
  bookingAmount,
  bookingStatus,
  payment,
  loading = false,
  actionLoading = false,
  onPay,
}: Props) {
  if (loading) {
    return (
      <CardShell
        icon={<CreditCard size={19} />}
        title="Checking payment"
        subtitle="Retrieving your latest payment information."
      >
        <p className="mt-4 text-sm text-[#91AA9B]">
          Loading payment details...
        </p>
      </CardShell>
    );
  }

  if (!payment) {
    return (
      <CardShell
        icon={<CreditCard size={19} />}
        title="Payment required"
        subtitle="Your quotation has been accepted. Complete payment before work begins."
      >
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs text-[#91AA9B]">Amount due</p>

            <p className="mt-1 text-2xl font-extrabold text-[#F0F6F1]">
              {money(bookingAmount)}
            </p>
          </div>

          <PayButton
            onClick={onPay}
            loading={actionLoading}
            label="Pay securely"
          />
        </div>
      </CardShell>
    );
  }

  if (payment.status === "PENDING") {
    return (
      <CardShell
        icon={<AlertCircle size={19} />}
        title="Payment processing"
        subtitle="We're waiting for confirmation from Paystack."
      >
        <div className="mt-4 rounded-2xl border border-[#315B45] bg-[#102D21] p-4 text-sm leading-6 text-[#B7CCBE]">
          If you've already completed payment, this section will reflect the
          confirmed status once it is received.
        </div>

        <div className="mt-4">
          <PayButton
            onClick={onPay}
            loading={actionLoading}
            label="Continue payment"
          />
        </div>
      </CardShell>
    );
  }

  if (payment.status === "COMPLETED") {
    const inProgress =
      bookingStatus === "MATERIALS_RELEASED" || bookingStatus === "IN_PROGRESS";

    const awaitingConfirmation = bookingStatus === "COMPLETED";

    const finished = bookingStatus === "COMPLETION_CONFIRMED";

    const title = inProgress
      ? "Work is underway"
      : awaitingConfirmation
        ? "Work completed"
        : finished
          ? "Booking completed"
          : "Payment secured";

    const description = inProgress
      ? "The approved materials advance has been released and your provider can proceed with the work."
      : awaitingConfirmation
        ? "Please inspect the completed work. Confirm completion when you're satisfied so the remaining payment can be released."
        : finished
          ? "You confirmed the completed work. Thank you for using Provia."
          : "Your payment has been received and secured. The provider has been notified and can continue with the materials-release process.";

    return (
      <CardShell
        icon={inProgress ? <Hammer size={19} /> : <ShieldCheck size={19} />}
        title={title}
        subtitle={description}
      >
        <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#315B45] bg-[#102D21] p-4 text-sm font-medium text-[#B7D7C1]">
          <CheckCircle2 size={17} />
          Payment confirmed
        </div>
      </CardShell>
    );
  }

  return (
    <CardShell
      icon={<AlertCircle size={19} />}
      title="Payment unsuccessful"
      subtitle={`Current payment status: ${payment.status}`}
    >
      <div className="mt-4 rounded-2xl border border-[#315B45] bg-[#102D21] p-4 text-sm leading-6 text-[#B7CCBE]">
        Your payment wasn't successful. You can safely try again.
      </div>

      <div className="mt-4">
        <PayButton
          onClick={onPay}
          loading={actionLoading}
          label="Try payment again"
        />
      </div>
    </CardShell>
  );
}

function PayButton({
  onClick,
  loading,
  label,
}: {
  onClick?: () => void | Promise<void>;
  loading: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="w-full rounded-xl border border-[#47795C] bg-[#174632] px-5 py-3 text-sm font-bold text-[#E5F0E8] transition hover:bg-[#20563A] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
    >
      {loading ? "Please wait..." : label}
    </button>
  );
}

function CardShell({
  icon,
  title,
  subtitle,
  children,
}: React.PropsWithChildren<{
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}>) {
  return (
    <section className="rounded-[26px] border border-[#234B39] bg-[#0B211A] p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#315B45] bg-[#123525] text-[#A9D1B8]">
          {icon}
        </span>

        <div className="min-w-0">
          <h3 className="text-lg font-bold text-[#EDF4EF]">{title}</h3>

          <p className="mt-1 text-sm leading-6 text-[#91AA9B]">{subtitle}</p>
        </div>
      </div>

      {children}
    </section>
  );
}
