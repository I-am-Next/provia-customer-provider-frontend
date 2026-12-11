"use client";

import { useQuery } from "@tanstack/react-query";

import { providerServiceService } from "@/api/services/provider-service.service";

export function useProviderServices(providerProfileId: string) {
  return useQuery({
    queryKey: ["provider-details", providerProfileId, "services"],

    queryFn: () =>
      providerServiceService.getProviderServices(providerProfileId),

    enabled: Boolean(providerProfileId),

    staleTime: 60 * 1000,
    retry: 1,
  });
}
