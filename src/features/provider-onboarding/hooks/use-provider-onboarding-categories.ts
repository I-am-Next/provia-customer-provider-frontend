"use client";

import { useQuery } from "@tanstack/react-query";

import { catalogService } from "@/api/services/catalog.service";

export function useProviderOnboardingCategories() {
  return useQuery({
    queryKey: ["provider-onboarding", "categories"],
    queryFn: () => catalogService.getCategories(),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
}
