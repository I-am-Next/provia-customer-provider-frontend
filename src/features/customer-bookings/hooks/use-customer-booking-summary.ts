"use client";

import { useCallback, useEffect, useState } from "react";

import {
  customerBookingService,
  type CustomerBookingSummary,
} from "@/api/services/customer-booking.service";

export function useCustomerBookingSummary() {
  const [summary, setSummary] = useState<CustomerBookingSummary | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await customerBookingService.getBookingSummary();

      setSummary(result);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to load booking statistics.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return {
    summary,
    loading,
    error,
    refresh,
  };
}
