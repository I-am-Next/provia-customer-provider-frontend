import {
  CalendarDays,
  MapPin,
  Paperclip,
  Wrench,
  UserRound,
} from "lucide-react";

import type { BookingAddressValues } from "./booking-address-step";
import type { BookingPhotoItem } from "./booking-photo-upload";
import BookingSection from "./booking-section";

type Props = {
  providerName: string;
  serviceName: string;
  description: string;
  notes: string;
  scheduledStart: string;
  scheduledEnd: string;
  address: BookingAddressValues;
  photos: BookingPhotoItem[];
};

function formatDateTime(value: string) {
  if (!value) return "Not selected";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function ReviewItem({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof UserRound;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#174735] bg-[#041A13] text-[#20D99B]">
        <Icon size={17} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#78998A]">
          {label}
        </p>
        <div className="mt-1.5 text-sm leading-6 text-[#E5F2E9]">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function BookingReviewStep({
  providerName,
  serviceName,
  description,
  notes,
  scheduledStart,
  scheduledEnd,
  address,
  photos,
}: Props) {
  const uploadedPhotos = photos.filter((photo) => photo.status === "uploaded");

  return (
    <div className="space-y-4">
      <BookingSection
        title="Review your booking"
        description="Check that everything is correct before sending your request."
      >
        <div className="space-y-5">
          <ReviewItem icon={Wrench} label="Service and provider">
            <p className="font-semibold">{serviceName}</p>
            <p className="text-xs text-[#91AA9B]">{providerName}</p>
          </ReviewItem>

          <div className="border-t border-white/[0.06]" />

          <ReviewItem icon={CalendarDays} label="Requested schedule">
            <p>Start: {formatDateTime(scheduledStart)}</p>
            <p className="mt-1">End: {formatDateTime(scheduledEnd)}</p>
          </ReviewItem>

          <div className="border-t border-white/[0.06]" />

          <ReviewItem icon={MapPin} label="Service location">
            <p>{address.addressLine1}</p>
            {address.addressLine2 && <p>{address.addressLine2}</p>}
            <p className="text-xs text-[#91AA9B]">
              {[
                address.city,
                address.state,
                address.postalCode,
                address.country,
              ]
                .filter(Boolean)
                .join(", ")}
            </p>
          </ReviewItem>

          <div className="border-t border-white/[0.06]" />

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#78998A]">
              Job description
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#E5F2E9]">
              {description}
            </p>
          </div>

          {notes && (
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#78998A]">
                Additional notes
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#E5F2E9]">
                {notes}
              </p>
            </div>
          )}

          <div className="border-t border-white/[0.06] pt-4">
            <ReviewItem icon={Paperclip} label="Photo attachments">
              <p>{uploadedPhotos.length} uploaded</p>
              {photos.some((photo) => photo.status !== "uploaded") && (
                <p className="mt-1 text-xs text-amber-300">
                  Some photos are not uploaded. Resolve them before submitting.
                </p>
              )}
            </ReviewItem>
          </div>
        </div>
      </BookingSection>

      <div className="rounded-[20px] border border-[#087D5A]/40 bg-[#06251C] p-5">
        <p className="text-sm font-semibold text-[#8EF2C5]">
          What happens next?
        </p>
        <p className="mt-2 text-xs leading-6 text-[#A5C1B0]">
          Your booking request will be sent to the provider. The provider can
          review the details and submit a quote. You can review and accept the
          quote before proceeding to payment.
        </p>
      </div>
    </div>
  );
}
