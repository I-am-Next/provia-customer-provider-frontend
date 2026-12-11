import type { Booking } from "@/api/types/booking";
import type { MediaFileResponse } from "@/api/types/media";

import type { BookingFormValues } from "../schemas/booking.schema";

export interface BookingWizardContext {
  providerProfileId: string;
  providerServiceId: string;
}

export interface UploadedBookingAttachment {
  file: File;
  previewUrl: string;
  uploadStatus: "PENDING" | "UPLOADING" | "UPLOADED" | "FAILED";
  media?: MediaFileResponse;
  error?: string;
}

export interface CreateBookingVariables {
  providerServiceId: string;
  values: BookingFormValues;
  mediaAttachmentIds: string[];
}

export interface CreateBookingResult {
  booking: Booking;
}
