import { apiClient } from "@/api/axios/client";

import type {
  Booking,
  BookingQuote,
  CreateBookingPayload,
} from "@/api/types/booking";

type CreatePaymentResponse = {
  payment: {
    paymentId: string;
    bookingId: string;
    amount: number;
    status: string;
    createdAt: string;
  };
  authorizationUrl: string;
  reference: string;
};

export type CustomerBookingFilter =
  | "ALL"
  | "AWAITING_QUOTE"
  | "QUOTED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export type CustomerBookingsPage = {
  content: Booking[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    offset: number;
    paged: boolean;
    unpaged: boolean;
    sort: Array<{
      direction: string;
      property: string;
      ignoreCase: boolean;
      nullHandling: string;
      ascending: boolean;
      descending: boolean;
    }>;
  };
  last: boolean;
  totalElements: number;
  totalPages: number;
  first: boolean;
  size: number;
  number: number;
  numberOfElements: number;
  sort: Array<{
    direction: string;
    property: string;
    ignoreCase: boolean;
    nullHandling: string;
    ascending: boolean;
    descending: boolean;
  }>;
  empty: boolean;
};

export type CustomerBookingSummary = {
  total: number;
  awaitingQuote: number;
  quoted: number;
  inProgress: number;
  completed: number;
  cancelled: number;
};

export const customerBookingService = {
  // ==========================================
  // Create Booking
  // ==========================================

  async createBooking(payload: CreateBookingPayload): Promise<Booking> {
    const response = await apiClient.post<Booking>("/bookings", payload);

    return response.data;
  },

  // ==========================================
  // My Bookings
  // ==========================================

  async getMyBookings(
    filter: CustomerBookingFilter = "ALL",
    page = 0,
    size = 20,
  ): Promise<CustomerBookingsPage> {
    const response = await apiClient.get<CustomerBookingsPage>("/bookings/me", {
      params: {
        filter,
        page,
        size,
        sort: "createdAt,desc",
      },
    });

    return response.data;
  },

  async getRecentBookings(): Promise<Booking[]> {
    const response = await apiClient.get<Booking[]>("/bookings/me/recent");

    return response.data;
  },

  async getUpcomingBookings(): Promise<Booking[]> {
    const response = await apiClient.get<Booking[]>("/bookings/me/upcoming");

    return response.data;
  },

  async getBookingSummary(): Promise<CustomerBookingSummary> {
    const response = await apiClient.get<CustomerBookingSummary>(
      "/bookings/me/summary",
    );

    return response.data;
  },

  async getBooking(id: string): Promise<Booking> {
    const response = await apiClient.get<Booking>(`/bookings/${id}`);

    return response.data;
  },

  // ==========================================
  // Quotes
  // ==========================================

  async getQuote(bookingId: string): Promise<BookingQuote> {
    const response = await apiClient.get<BookingQuote>(
      `/bookings/${bookingId}/quote`,
    );

    return response.data;
  },

  async acceptQuote(bookingId: string): Promise<BookingQuote> {
    const response = await apiClient.post<BookingQuote>(
      `/bookings/${bookingId}/quote/accept`,
    );

    return response.data;
  },

  async rejectQuote(bookingId: string): Promise<BookingQuote> {
    const response = await apiClient.post<BookingQuote>(
      `/bookings/${bookingId}/quote/reject`,
    );

    return response.data;
  },

  // ==========================================
  // Payment
  // ==========================================

  async createPayment(bookingId: string): Promise<CreatePaymentResponse> {
    const response = await apiClient.post("/api/v1/payments", {
      bookingId,
    });

    return response.data.data;
  },

  // ==========================================
  // Booking Actions
  // ==========================================

  async cancelBooking(id: string): Promise<Booking> {
    const response = await apiClient.post<Booking>(`/bookings/${id}/cancel`);

    return response.data;
  },

  async confirmCompletion(id: string): Promise<Booking> {
    const response = await apiClient.post<Booking>(
      `/bookings/${id}/confirm-completion`,
    );

    return response.data;
  },
};
