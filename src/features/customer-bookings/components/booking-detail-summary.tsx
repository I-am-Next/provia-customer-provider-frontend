import { CalendarDays, Clock3, Hash, MapPin } from "lucide-react";

import type { Booking } from "@/api/types/booking";

import CustomerBookingStatusPill from "./customer-booking-status-pill";

type Props = {
  booking: Booking;
};

const dateFormat = (value: string) => {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "Not scheduled"
    : date.toLocaleDateString("en-NG", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
};

export default function BookingDetailSummary({ booking }: Props) {
  const address = [
    booking.address.addressLine1,
    booking.address.addressLine2,
    booking.address.city,
    booking.address.state,
    booking.address.country,
  ]
    .filter(Boolean)
    .join(", ");

  const duration = Math.max(
    1,
    Math.ceil(
      (new Date(booking.scheduledEnd).getTime() -
        new Date(booking.scheduledStart).getTime()) /
        86400000,
    ) || 1,
  );

  return (
    <section className="overflow-hidden rounded-[28px] border border-[#234B39] bg-[#0B211A]">
      <div className="border-b border-[#234B39] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#86B69A]">
            Your service
          </p>

          <CustomerBookingStatusPill status={booking.status} />
        </div>

        <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#F1F6F1] sm:text-3xl">
          {booking.serviceName}
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#A7BDAE]">
          {booking.description || "No additional job description provided."}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-px bg-[#234B39]">
        <SummaryItem
          icon={<CalendarDays size={16} />}
          label="Scheduled date"
          value={dateFormat(booking.scheduledStart)}
        />

        <SummaryItem
          icon={<Clock3 size={16} />}
          label="Estimated duration"
          value={`${duration} day${duration === 1 ? "" : "s"}`}
        />

        <div className="col-span-2">
          <SummaryItem
            icon={<MapPin size={16} />}
            label="Service location"
            value={address || "Location unavailable"}
          />
        </div>

        <div className="col-span-2">
          <SummaryItem
            icon={<Hash size={16} />}
            label="Booking reference"
            value={booking.id}
            mono
          />
        </div>
      </div>
    </section>
  );
}

function SummaryItem({
  icon,
  label,
  value,
  mono = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="min-w-0 bg-[#0B211A] p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[#8FB9A0]">
        {icon}

        <span className="text-[10px] font-bold uppercase tracking-[0.14em]">
          {label}
        </span>
      </div>

      <p
        className={`mt-2 break-words text-sm font-semibold leading-6 text-[#E7F0E9] ${
          mono ? "text-xs font-medium tracking-wide" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}
