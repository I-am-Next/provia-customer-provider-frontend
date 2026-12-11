import { apiClient } from "@/api/axios/client";
import type { Booking, BookingQuote } from "@/api/types/booking";

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function extractBookingPage(payload: unknown): Booking[] {
  if (Array.isArray(payload)) {
    return payload as Booking[];
  }

  if (!isRecord(payload)) {
    throw new Error(
      "Invalid provider jobs response: expected a booking page or booking array.",
    );
  }

  if (Array.isArray(payload.content)) {
    return payload.content as Booking[];
  }

  if (Array.isArray(payload.data)) {
    return payload.data as Booking[];
  }

  if (isRecord(payload.data)) {
    const data = payload.data;

    if (Array.isArray(data.content)) {
      return data.content as Booking[];
    }

    if (Array.isArray(data.data)) {
      return data.data as Booking[];
    }

    if (isRecord(data.data) && Array.isArray(data.data.content)) {
      return data.data.content as Booking[];
    }
  }

  if (Array.isArray(payload.bookings)) {
    return payload.bookings as Booking[];
  }

  if (Array.isArray(payload.items)) {
    return payload.items as Booking[];
  }

  const keys = Object.keys(payload).join(", ") || "none";

  throw new Error(
    `Invalid provider jobs response. Expected a booking page containing a content array. Received keys: ${keys}`,
  );
}

export const bookingService = {
  // ==========================================
  // Queries
  // ==========================================

  async getProviderJobs(): Promise<Booking[]> {
    const response = await apiClient.get<unknown>("/bookings/provider");

    return extractBookingPage(response.data);
  },

  async getAvailableJobs(): Promise<Booking[]> {
    const response = await apiClient.get<unknown>(
      "/bookings/provider/available",
    );

    return extractBookingPage(response.data);
  },

  async getCustomerBookings(): Promise<Booking[]> {
    const response = await apiClient.get<unknown>("/bookings/me");

    return extractBookingPage(response.data);
  },

  // Provider-specific booking detail endpoint.
  async getProviderJob(id: string): Promise<Booking> {
    const response = await apiClient.get<Booking>(`/bookings/provider/${id}`);

    return response.data;
  },

  async getJob(id: string): Promise<Booking> {
    const response = await apiClient.get<Booking>(`/bookings/${id}`);

    return response.data;
  },

  async getQuote(bookingId: string): Promise<BookingQuote> {
    const response = await apiClient.get<BookingQuote>(
      `/bookings/${bookingId}/quote`,
    );

    return response.data;
  },

  // ==========================================
  // Provider Actions
  // ==========================================

  async acceptJob(id: string): Promise<Booking> {
    const response = await apiClient.post<Booking>(
      `/bookings/provider/${id}/accept`,
    );

    return response.data;
  },

  async rejectJob(id: string): Promise<Booking> {
    const response = await apiClient.post<Booking>(
      `/bookings/provider/${id}/reject`,
    );

    return response.data;
  },

  async startJob(id: string): Promise<Booking> {
    const response = await apiClient.post<Booking>(
      `/bookings/provider/${id}/start`,
    );

    return response.data;
  },

  async completeJob(id: string): Promise<Booking> {
    const response = await apiClient.post<Booking>(
      `/bookings/provider/${id}/complete`,
    );

    return response.data;
  },

  // ==========================================
  // Quote
  // ==========================================

  async submitQuote(
    bookingId: string,
    payload: {
      labourAmount: number;
      materialsAmount: number;
      description: string;
      estimatedDurationDays: number;
    },
  ): Promise<BookingQuote> {
    const response = await apiClient.post<BookingQuote>(
      `/bookings/provider/${bookingId}/quote`,
      payload,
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
  // Escrow and materials release
  // ==========================================

  async requestMaterialsRelease(id: string) {
    const response = await apiClient.post(
      `/bookings/${id}/request-material-release`,
    );

    return response.data;
  },

  async requestWithdrawal(id: string) {
    const response = await apiClient.post(`/bookings/provider/${id}/withdraw`);

    return response.data;
  },
};
