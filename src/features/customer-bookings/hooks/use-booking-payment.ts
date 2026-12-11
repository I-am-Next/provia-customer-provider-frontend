"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { paymentService } from "@/api/services/payment.service";
import type { Payment } from "@/api/types/payment";
import { useAuthStore } from "@/store/auth/auth.store";

type Options = {
  bookingId: string;
};

export function useBookingPayment({ bookingId }: Options) {
  const user = useAuthStore((state) => state.user);

  const [payment, setPayment] = useState<Payment | null>(null);
  const [loading, setLoading] = useState(Boolean(bookingId));
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestInFlight = useRef(false);

  const loadPayment = useCallback(
    async (background = false) => {
      if (!bookingId) {
        setPayment(null);
        setLoading(false);
        return;
      }

      if (!background) setLoading(true);

      try {
        const result = await paymentService.getPaymentByBooking(bookingId);
        setPayment(result);
        setError(null);
      } catch (cause) {
        setPayment(null);

        setError(
          cause instanceof Error
            ? cause.message
            : "Unable to load payment information.",
        );
      } finally {
        if (!background) setLoading(false);
      }
    },
    [bookingId],
  );

  useEffect(() => {
    void loadPayment();
  }, [loadPayment]);

  useEffect(() => {
    if (!bookingId || payment?.status !== "PENDING") return;

    let active = true;

    const interval = window.setInterval(async () => {
      if (!active || requestInFlight.current) return;

      requestInFlight.current = true;

      try {
        const latest = await paymentService.getPaymentByBooking(bookingId);

        if (active) {
          setPayment(latest);
          setError(null);
        }
      } catch (cause) {
        if (active) {
          setError(
            cause instanceof Error
              ? cause.message
              : "Unable to refresh payment status.",
          );
        }
      } finally {
        requestInFlight.current = false;
      }
    }, 10000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, [bookingId, payment?.status]);

  const pay = useCallback(async () => {
    if (!bookingId) {
      throw new Error("Booking ID is required to initialize payment.");
    }

    if (!user?.email) {
      throw new Error("Authenticated user email not found.");
    }

    try {
      setActionLoading(true);
      setError(null);

      const response = await paymentService.createPayment(
        bookingId,
        user.email,
      );

      if (!response.authorizationUrl) {
        throw new Error("Payment service did not return a checkout URL.");
      }

      window.location.assign(response.authorizationUrl);
    } catch (cause) {
      const message =
        cause instanceof Error
          ? cause.message
          : "Unable to initialize payment.";

      setError(message);
      throw cause;
    } finally {
      setActionLoading(false);
    }
  }, [bookingId, user?.email]);

  return {
    payment,
    loading,
    actionLoading,
    error,
    refresh: loadPayment,
    pay,
  };
}
