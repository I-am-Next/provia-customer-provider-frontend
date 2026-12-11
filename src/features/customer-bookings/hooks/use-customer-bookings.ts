"use client";

import { useCallback, useEffect, useState } from "react";

import {
  customerBookingService,
  type CustomerBookingFilter as ApiCustomerBookingFilter,
} from "@/api/services/customer-booking.service";

import type { Booking } from "@/api/types/booking";
import type { CustomerBookingFilter } from "../components/customer-booking-filters";

interface UseCustomerBookingsOptions {
  filter?: CustomerBookingFilter;
}

function mapFilterToApi(
  filter: CustomerBookingFilter,
): ApiCustomerBookingFilter {
  const filters: Record<CustomerBookingFilter, ApiCustomerBookingFilter> = {
    All: "ALL",
    "Awaiting Quote": "AWAITING_QUOTE",
    Quoted: "QUOTED",
    "In Progress": "IN_PROGRESS",
    Completed: "COMPLETED",
    Cancelled: "CANCELLED",
  };

  return filters[filter];
}

export function useCustomerBookings(options: UseCustomerBookingsOptions = {}) {
  const { filter = "All" } = options;

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState(0);

  const size = 20;

  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const loadBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await customerBookingService.getMyBookings(
        mapFilterToApi(filter),
        page,
        size,
      );

      setBookings(result.content);
      setTotalPages(result.totalPages);
      setTotalElements(result.totalElements);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to load your bookings.",
      );
    } finally {
      setLoading(false);
    }
  }, [filter, page]);

  useEffect(() => {
    setPage(0);
  }, [filter]);

  useEffect(() => {
    void loadBookings();
  }, [loadBookings]);

  const nextPage = useCallback(() => {
    setPage((current) => (current + 1 < totalPages ? current + 1 : current));
  }, [totalPages]);

  const previousPage = useCallback(() => {
    setPage((current) => Math.max(0, current - 1));
  }, []);

  return {
    bookings,
    loading,
    error,
    page,
    size,
    totalPages,
    totalElements,
    nextPage,
    previousPage,
    refresh: loadBookings,
  };
}
