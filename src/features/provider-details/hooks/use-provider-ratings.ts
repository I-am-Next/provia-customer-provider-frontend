"use client";

import { useQuery } from "@tanstack/react-query";

import { providerService } from "@/api/services/provider.service";

export function useProviderRatings(providerProfileId: string) {
  return useQuery({
    queryKey: ["provider-details", providerProfileId, "reviews", 0],

    queryFn: () => providerService.getProviderReviews(providerProfileId, 0, 10),

    enabled: Boolean(providerProfileId),

    staleTime: 60 * 1000,
    retry: 1,
  });
}
