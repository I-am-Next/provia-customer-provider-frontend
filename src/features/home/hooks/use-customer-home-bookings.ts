"use client";

import { useCallback, useEffect, useState } from "react";

import type { Booking } from "@/api/types/booking";
import {
  customerBookingService,
  type CustomerBookingSummary,
} from "@/api/services/customer-booking.service";

export function useCustomerHomeBookings() {
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  const [upcomingBookings, setUpcomingBookings] = useState<Booking[]>([]);
  const [summary, setSummary] = useState<CustomerBookingSummary | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboardBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [recent, upcoming, bookingSummary] = await Promise.all([
        customerBookingService.getRecentBookings(),
        customerBookingService.getUpcomingBookings(),
        customerBookingService.getBookingSummary(),
      ]);

      setRecentBookings(recent);
      setUpcomingBookings(upcoming);
      setSummary(bookingSummary);
    } catch (error) {
      console.error("Failed to load customer dashboard bookings.", error);

      setRecentBookings([]);
      setUpcomingBookings([]);
      setSummary(null);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to load booking information.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboardBookings();
  }, [loadDashboardBookings]);

  return {
    recentBookings,
    upcomingBookings,
    summary,

    loading,
    error,

    refresh: loadDashboardBookings,
  };
}
