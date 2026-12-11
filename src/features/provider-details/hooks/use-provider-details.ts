"use client";

import { useQuery } from "@tanstack/react-query";

import { providerService } from "@/api/services/provider.service";

export function useProviderDetails(providerProfileId: string) {
  return useQuery({
    queryKey: ["provider-details", providerProfileId],

    queryFn: () => providerService.getPublicProviderProfile(providerProfileId),

    enabled: Boolean(providerProfileId),

    staleTime: 60 * 1000,
    retry: 1,
  });
}
