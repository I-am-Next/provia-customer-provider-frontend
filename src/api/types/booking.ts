export type BookingStatus =
  | "REQUESTED"
  | "REJECTED"
  | "EXPIRED"
  | "AWAITING_QUOTE"
  | "QUOTE_SENT"
  | "QUOTE_ACCEPTED"
  | "QUOTE_REJECTED"
  | "PAYMENT_COMPLETED"
  | "MATERIALS_RELEASED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "COMPLETION_CONFIRMED"
  | "CANCELLED";

export interface BookingAddress {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state?: string;
  postalCode?: string;
  country: string;
}

export interface CreateBookingPayload {
  providerServiceId: string;
  address: BookingAddress;
  description?: string;
  notes?: string;
  scheduledStart: string;
  scheduledEnd: string;
  mediaAttachmentIds?: string[];
}

export interface Booking {
  id: string;
  userId: string;
  providerUserId: string;
  providerServiceId: string;
  serviceName: string;
  description: string;
  price: number;
  address: BookingAddress;
  scheduledStart: string;
  scheduledEnd: string;
  status: BookingStatus;
  notes?: string | null;
  createdAt: string;
  mediaAttachmentIds: string[];
}

export interface BookingQuote {
  id: string;
  bookingId: string;
  providerId: string;
  labourAmount: number;
  materialsAmount: number;
  serviceFee: number;
  totalAmount: number;
  description: string;
  estimatedDurationDays: number;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
  createdAt: string;
}
