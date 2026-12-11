"use client";

import { useEffect, useState } from "react";

import { bookingService } from "@/api/services/booking.service";
import type { BookingQuote } from "@/api/types/booking";

export function useBookingQuote(bookingId?: string) {
  const [quote, setQuote] = useState<BookingQuote | null>(null);
  const [loading, setLoading] = useState(Boolean(bookingId));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    if (!bookingId) {
      setQuote(null);
      setLoading(false);
      setError(null);
      return;
    }

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const result = await bookingService.getQuote(bookingId!);

        if (active) setQuote(result);
      } catch (cause) {
        if (!active) return;

        setQuote(null);
        setError(
          cause instanceof Error
            ? cause.message
            : "Failed to load booking quote.",
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [bookingId]);

  return { quote, loading, error };
}
