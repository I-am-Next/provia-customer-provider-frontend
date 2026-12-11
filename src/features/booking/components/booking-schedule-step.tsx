"use client";

import { CalendarDays, Clock3 } from "lucide-react";
import BookingSection from "./booking-section";

type Props = {
  scheduledStart: string;
  scheduledEnd: string;
  onStartChange: (value: string) => void;
  onEndChange: (value: string) => void;
  errors?: {
    scheduledStart?: string;
    scheduledEnd?: string;
  };
  minimumDateTime: string;
};

const inputClass =
  "w-full rounded-xl border border-[#24513D] bg-[#041A13] px-4 py-3.5 text-sm text-[#EDF7F0] outline-none transition focus:border-[#20D99B] focus:ring-1 focus:ring-[#20D99B]/20";

export default function BookingScheduleStep({
  scheduledStart,
  scheduledEnd,
  onStartChange,
  onEndChange,
  errors,
  minimumDateTime,
}: Props) {
  return (
    <BookingSection
      title="When should the work begin?"
      description="Choose the date and time that works best for you."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="scheduled-start"
            className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-[#DDECE2]"
          >
            <CalendarDays size={16} className="text-[#20D99B]" />
            Start date and time
          </label>

          <input
            id="scheduled-start"
            type="datetime-local"
            min={minimumDateTime}
            value={scheduledStart}
            onChange={(event) => onStartChange(event.target.value)}
            className={inputClass}
          />

          {errors?.scheduledStart && (
            <p className="mt-2 text-xs text-red-400">{errors.scheduledStart}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="scheduled-end"
            className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-[#DDECE2]"
          >
            <Clock3 size={16} className="text-[#20D99B]" />
            Expected end date and time
          </label>

          <input
            id="scheduled-end"
            type="datetime-local"
            min={scheduledStart || minimumDateTime}
            value={scheduledEnd}
            onChange={(event) => onEndChange(event.target.value)}
            className={inputClass}
          />

          {errors?.scheduledEnd && (
            <p className="mt-2 text-xs text-red-400">{errors.scheduledEnd}</p>
          )}
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-[#174735] bg-[#041A13] p-4">
        <p className="text-xs leading-6 text-[#91AA9B]">
          Your selected time is a scheduling preference. The provider may need
          to confirm the appointment.
        </p>
      </div>
    </BookingSection>
  );
}
