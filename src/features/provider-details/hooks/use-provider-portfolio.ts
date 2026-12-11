"use client";

import { useQuery } from "@tanstack/react-query";

import { providerService } from "@/api/services/provider.service";

export function useProviderPortfolio(providerProfileId: string) {
  return useQuery({
    queryKey: ["provider-details", providerProfileId, "portfolio"],

    queryFn: () =>
      providerService.getProviderPortfolio(providerProfileId, 0, 24),

    enabled: Boolean(providerProfileId),

    staleTime: 60 * 1000,
    retry: 1,
  });
}
