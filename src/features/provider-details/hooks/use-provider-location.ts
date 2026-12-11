"use client";

import { useQuery } from "@tanstack/react-query";

import { providerLocationService } from "@/api/services/provider-location.service";

export function useProviderLocation(providerProfileId: string) {
  return useQuery({
    queryKey: ["provider-details", providerProfileId, "location"],

    queryFn: () =>
      providerLocationService.getPublicOperatingLocation(providerProfileId),

    enabled: Boolean(providerProfileId),

    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
}
