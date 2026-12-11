"use client";

import { FileText } from "lucide-react";
import BookingSection from "./booking-section";

type Props = {
  description: string;
  notes: string;
  onDescriptionChange: (value: string) => void;
  onNotesChange: (value: string) => void;
  errors?: {
    description?: string;
    notes?: string;
  };
};

const fieldClass =
  "w-full rounded-xl border border-[#24513D] bg-[#041A13] px-4 py-3.5 text-sm text-[#EDF7F0] outline-none transition placeholder:text-[#607D6E] focus:border-[#20D99B] focus:ring-1 focus:ring-[#20D99B]/20";

export default function BookingJobDetailsStep({
  description,
  notes,
  onDescriptionChange,
  onNotesChange,
  errors,
}: Props) {
  return (
    <BookingSection
      title="Tell us about the job"
      description="Give the professional enough information to understand what you need."
    >
      <div className="space-y-6">
        <div>
          <label
            htmlFor="booking-description"
            className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-[#DDECE2]"
          >
            <FileText size={16} className="text-[#20D99B]" />
            What do you need help with?
            <span className="text-red-400">*</span>
          </label>

          <textarea
            id="booking-description"
            value={description}
            onChange={(event) => onDescriptionChange(event.target.value)}
            rows={5}
            maxLength={1000}
            placeholder="Describe the problem, the work required, or what you want the professional to do..."
            className={`${fieldClass} resize-y`}
          />

          <div className="mt-2 flex justify-between gap-3">
            {errors?.description ? (
              <p className="text-xs text-red-400">{errors.description}</p>
            ) : (
              <span className="text-[10px] text-[#78998A]">
                Be as specific as possible.
              </span>
            )}
            <span className="shrink-0 text-[10px] text-[#78998A]">
              {description.length}/1000
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="booking-notes"
            className="mb-2.5 block text-xs font-semibold text-[#DDECE2]"
          >
            Additional notes{" "}
            <span className="font-normal text-[#78998A]">(optional)</span>
          </label>

          <textarea
            id="booking-notes"
            value={notes}
            onChange={(event) => onNotesChange(event.target.value)}
            rows={3}
            maxLength={1000}
            placeholder="Anything else the professional should know?"
            className={`${fieldClass} resize-y`}
          />

          <div className="mt-2 flex justify-between gap-3">
            {errors?.notes && (
              <p className="text-xs text-red-400">{errors.notes}</p>
            )}
            <span className="ml-auto text-[10px] text-[#78998A]">
              {notes.length}/1000
            </span>
          </div>
        </div>
      </div>
    </BookingSection>
  );
}
