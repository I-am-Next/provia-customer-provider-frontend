export const BOOKING_MEDIA_RULES = {
  maxFiles: 10,
  maxFileSizeBytes: 10 * 1024 * 1024,
  acceptedMimeTypes: ["image/jpeg", "image/png", "image/webp"],
} as const;

export type BookingMediaValidation =
  | { valid: true }
  | { valid: false; reason: string };

export function validateBookingMediaFile(file: File): BookingMediaValidation {
  if (
    !BOOKING_MEDIA_RULES.acceptedMimeTypes.includes(
      file.type as (typeof BOOKING_MEDIA_RULES.acceptedMimeTypes)[number],
    )
  ) {
    return {
      valid: false,
      reason: "Only JPEG, PNG and WebP images are supported.",
    };
  }

  if (file.size > BOOKING_MEDIA_RULES.maxFileSizeBytes) {
    return {
      valid: false,
      reason: "Each image must be 10 MB or smaller.",
    };
  }

  return { valid: true };
}

export function validateBookingMediaCount(
  currentCount: number,
  incomingCount: number,
): BookingMediaValidation {
  if (currentCount + incomingCount > BOOKING_MEDIA_RULES.maxFiles) {
    return {
      valid: false,
      reason: `You can attach a maximum of ${BOOKING_MEDIA_RULES.maxFiles} photos.`,
    };
  }

  return { valid: true };
}
