"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { customerBookingService } from "@/api/services/customer-booking.service";
import type { Booking, CreateBookingPayload } from "@/api/types/booking";

export const customerBookingKeys = {
  all: ["customer-bookings"] as const,
  lists: () => [...customerBookingKeys.all, "list"] as const,
  detail: (bookingId: string) =>
    [...customerBookingKeys.all, "detail", bookingId] as const,
  summary: () => [...customerBookingKeys.all, "summary"] as const,
};

export function useCreateBooking() {
  const queryClient = useQueryClient();

  return useMutation<Booking, Error, CreateBookingPayload>({
    mutationFn: customerBookingService.createBooking,

    onSuccess: async (booking) => {
      queryClient.setQueryData(customerBookingKeys.detail(booking.id), booking);

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: customerBookingKeys.lists(),
        }),
        queryClient.invalidateQueries({
          queryKey: customerBookingKeys.summary(),
        }),
      ]);
    },
  });
}
