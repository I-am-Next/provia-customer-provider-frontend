"use client";

import { useQuery } from "@tanstack/react-query";

import { providerServiceService } from "@/api/services/provider-service.service";

export const providerServicesKeys = {
  all: ["provider-services"] as const,
  mine: () => [...providerServicesKeys.all, "mine"] as const,
};

export function useProviderServices() {
  return useQuery({
    queryKey: providerServicesKeys.mine(),
    queryFn: providerServiceService.getMyServices,
    staleTime: 60_000,
    retry: 1,
  });
}
