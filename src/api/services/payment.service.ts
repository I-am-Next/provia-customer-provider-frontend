import { apiClient } from "@/api/axios/client";
import type { Payment, PaymentInitialization } from "@/api/types/payment";

export const paymentService = {
  // ==========================================
  // Initialize Payment
  // ==========================================

  async createPayment(
    bookingId: string,
    customerEmail: string,
  ): Promise<PaymentInitialization> {
    const response = await apiClient.post("/payments", {
      bookingId,
      customerEmail,
    });

    return response.data.data;
  },

  // ==========================================
  // Get Payment by Booking
  // ==========================================

  async getPaymentByBooking(bookingId: string): Promise<Payment> {
    const response = await apiClient.get(`/payments/booking/${bookingId}`);

    return response.data.data;
  },

  // ==========================================
  // Get Payment
  // ==========================================

  async getPayment(paymentId: string): Promise<Payment> {
    const response = await apiClient.get(`/payments/${paymentId}`);

    return response.data.data;
  },

  // ==========================================
  // My Payments
  // ==========================================

  async getMyPayments(): Promise<Payment[]> {
    const response = await apiClient.get("/payments");

    return response.data.data;
  },
};
