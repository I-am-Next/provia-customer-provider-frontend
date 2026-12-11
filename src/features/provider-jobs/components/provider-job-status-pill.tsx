"use client";

import type { BookingStatus } from "@/api/types/booking";
import { AlertCircle, Check, CircleDot, Clock3 } from "lucide-react";

type Props = {
  status: BookingStatus;
};

const styles: Record<
  BookingStatus,
  {
    label: string;
    className: string;
    icon: typeof CircleDot;
  }
> = {
  REQUESTED: {
    label: "New request",
    className: "border-[#75623A]/50 bg-[#3A3020]/65 text-[#D8BE86]",
    icon: CircleDot,
  },
  REJECTED: {
    label: "Rejected",
    className: "border-[#70413D]/50 bg-[#382421]/65 text-[#D99E96]",
    icon: AlertCircle,
  },
  EXPIRED: {
    label: "Expired",
    className: "border-[#46544F]/60 bg-[#25332D]/65 text-[#A5B6AC]",
    icon: Clock3,
  },
  AWAITING_QUOTE: {
    label: "Awaiting quote",
    className: "border-[#75623A]/50 bg-[#3A3020]/65 text-[#D8BE86]",
    icon: Clock3,
  },
  QUOTE_SENT: {
    label: "Quote sent",
    className: "border-[#485777]/50 bg-[#252F46]/65 text-[#AAB9DA]",
    icon: Clock3,
  },
  QUOTE_ACCEPTED: {
    label: "Quote accepted",
    className: "border-[#37634A]/50 bg-[#193729]/65 text-[#A6CEB0]",
    icon: Check,
  },
  QUOTE_REJECTED: {
    label: "Quote rejected",
    className: "border-[#70413D]/50 bg-[#382421]/65 text-[#D99E96]",
    icon: AlertCircle,
  },
  PAYMENT_COMPLETED: {
    label: "Payment received",
    className: "border-[#37634A]/50 bg-[#193729]/65 text-[#A6CEB0]",
    icon: Check,
  },
  MATERIALS_RELEASED: {
    label: "Materials released",
    className: "border-[#3C665D]/50 bg-[#193A35]/65 text-[#A1CFC0]",
    icon: Check,
  },
  IN_PROGRESS: {
    label: "In progress",
    className: "border-[#3F6071]/50 bg-[#1C3440]/65 text-[#A5C9D9]",
    icon: CircleDot,
  },
  COMPLETED: {
    label: "Completed",
    className: "border-[#37634A]/50 bg-[#193729]/65 text-[#A6CEB0]",
    icon: Check,
  },
  COMPLETION_CONFIRMED: {
    label: "Completed",
    className: "border-[#37634A]/50 bg-[#193729]/65 text-[#A6CEB0]",
    icon: Check,
  },
  CANCELLED: {
    label: "Cancelled",
    className: "border-[#70413D]/50 bg-[#382421]/65 text-[#D99E96]",
    icon: AlertCircle,
  },
};

export default function ProviderJobStatusPill({ status }: Props) {
  const config = styles[status];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex max-w-full shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-semibold ${config.className}`}
    >
      <Icon size={11} strokeWidth={2} />
      <span>{config.label}</span>
    </span>
  );
}
