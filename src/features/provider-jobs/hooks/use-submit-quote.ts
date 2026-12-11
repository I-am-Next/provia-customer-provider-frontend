"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { bookingService } from "@/api/services/booking.service";

export type SubmitQuoteVariables = {
  bookingId: string;
  data: {
    labourAmount: number;
    materialsAmount: number;
    estimatedDurationDays: number;
    description: string;
  };
};

export function useSubmitQuote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ bookingId, data }: SubmitQuoteVariables) =>
      bookingService.submitQuote(bookingId, data),

    onSuccess: async (_result, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["provider-jobs"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["provider-job"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["provider-job", variables.bookingId],
        }),
      ]);
    },
  });
}
