"use client";

import { useQuery } from "@tanstack/react-query";

import { catalogService } from "@/api/services/catalog.service";

export const categoryDetailKeys = {
  all: ["catalog", "category-details"] as const,

  detail: (categoryId: string) =>
    [...categoryDetailKeys.all, categoryId] as const,
};

export function useCategoryDetails(categoryId: string) {
  return useQuery({
    queryKey: categoryDetailKeys.detail(categoryId),

    queryFn: () => catalogService.getCategory(categoryId),

    enabled: Boolean(categoryId),

    staleTime: 30 * 1000,
    refetchInterval: 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 1,
  });
}
