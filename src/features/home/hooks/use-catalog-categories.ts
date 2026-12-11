"use client";

import { useQuery } from "@tanstack/react-query";

import { catalogService } from "@/api/services/catalog.service";

export const catalogCategoryKeys = {
  all: ["catalog", "categories"] as const,
};

export const useCatalogCategories = () => {
  return useQuery({
    queryKey: catalogCategoryKeys.all,
    queryFn: catalogService.getCategories,

    // Consider cached data fresh for 30 seconds.
    staleTime: 30 * 1000,

    // Refresh categories every 60 seconds.
    refetchInterval: 60 * 1000,

    // Refresh when the customer returns to the browser tab.
    refetchOnWindowFocus: true,

    // Refresh when the internet connection is restored.
    refetchOnReconnect: true,

    // Retry failed requests once.
    retry: 1,
  });
};
