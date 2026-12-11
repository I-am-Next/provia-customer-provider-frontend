"use client";

import type { BookingStatus } from "@/api/types/booking";

type Props = {
  status: BookingStatus;
};

const statusStyles: Record<
  BookingStatus,
  { label: string; color: string; dot: string }
> = {
  REQUESTED: {
    label: "Requested",
    color: "border-[#8BD9F5]/40 text-[#8BD9F5]",
    dot: "bg-[#8BD9F5]",
  },
  REJECTED: {
    label: "Rejected",
    color: "border-[#FF8585]/40 text-[#FF9999]",
    dot: "bg-[#FF8585]",
  },
  EXPIRED: {
    label: "Expired",
    color: "border-[#A1A1AA]/40 text-[#C4C4CC]",
    dot: "bg-[#A1A1AA]",
  },
  AWAITING_QUOTE: {
    label: "Preparing quote",
    color: "border-[#FFD166]/40 text-[#FFD166]",
    dot: "bg-[#FFD166]",
  },
  QUOTE_SENT: {
    label: "Quote sent",
    color: "border-[#8BD9F5]/40 text-[#8BD9F5]",
    dot: "bg-[#8BD9F5]",
  },
  QUOTE_ACCEPTED: {
    label: "Awaiting payment",
    color: "border-[#C4A5FF]/40 text-[#C4A5FF]",
    dot: "bg-[#C4A5FF]",
  },
  QUOTE_REJECTED: {
    label: "Quote rejected",
    color: "border-[#FF8585]/40 text-[#FF9999]",
    dot: "bg-[#FF8585]",
  },
  PAYMENT_COMPLETED: {
    label: "Payment received",
    color: "border-[#39FFC0]/45 text-[#39FFC0]",
    dot: "bg-[#39FFC0]",
  },
  MATERIALS_RELEASED: {
    label: "Materials released",
    color: "border-[#8BD9F5]/40 text-[#8BD9F5]",
    dot: "bg-[#8BD9F5]",
  },
  IN_PROGRESS: {
    label: "In progress",
    color: "border-[#39FFC0]/50 text-[#39FFC0]",
    dot: "bg-[#39FFC0]",
  },
  COMPLETED: {
    label: "Awaiting confirmation",
    color: "border-[#FFD166]/40 text-[#FFD166]",
    dot: "bg-[#FFD166]",
  },
  COMPLETION_CONFIRMED: {
    label: "Completed",
    color: "border-[#39E89B]/45 text-[#39E89B]",
    dot: "bg-[#39E89B]",
  },
  CANCELLED: {
    label: "Cancelled",
    color: "border-[#FF8585]/40 text-[#FF9999]",
    dot: "bg-[#FF8585]",
  },
};

export default function CustomerBookingStatusPill({ status }: Props) {
  const style = statusStyles[status];

  return (
    <span
      className={`
        inline-flex max-w-[145px] shrink-0 items-center gap-1.5
        rounded-full border bg-transparent
        px-2.5 py-1.5
        text-[9px] font-bold leading-tight
        ${style.color}
      `}
    >
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`} />
      <span className="truncate">{style.label}</span>
    </span>
  );
}
