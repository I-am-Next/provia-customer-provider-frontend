"use client";

import { useCallback, useEffect, useState } from "react";
import { customerBookingService } from "@/api/services/customer-booking.service";
import type { Booking } from "@/api/types/booking";

export function useCustomerBookingDetail(bookingId: string) {
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [reloadKey, setReloadKey] = useState(0);

  const refresh = useCallback(() => {
    setReloadKey((current) => current + 1);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadBooking() {
      if (!bookingId) {
        setBooking(null);
        setError("A booking ID is required.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const result = await customerBookingService.getBooking(bookingId);

        if (active) {
          setBooking(result);
        }
      } catch (err) {
        console.error("Failed to load booking details.", err);

        if (active) {
          setBooking(null);
          setError("We couldn't load this booking. Please try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadBooking();

    return () => {
      active = false;
    };
  }, [bookingId, reloadKey]);

  return {
    booking,
    loading,
    error,
    refresh,
  };
}
