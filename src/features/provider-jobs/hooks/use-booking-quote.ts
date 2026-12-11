"use client";

import { useEffect, useState } from "react";

import { bookingService } from "@/api/services/booking.service";
import type { BookingQuote } from "@/api/types/booking";

export function useBookingQuote(bookingId: string) {
  const [quote, setQuote] = useState<BookingQuote | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadQuote() {
      try {
        setLoading(true);

        const data = await bookingService.getQuote(bookingId);

        if (mounted) {
          setQuote(data);
        }
      } catch {
        // No quote yet (404) or another error.
        // We simply keep quote as null.
        if (mounted) {
          setQuote(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadQuote();

    return () => {
      mounted = false;
    };
  }, [bookingId]);

  return {
    quote,
    loading,
  };
}
