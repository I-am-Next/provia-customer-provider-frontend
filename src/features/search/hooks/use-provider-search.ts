"use client";

import { useQuery } from "@tanstack/react-query";

import { searchProviders } from "@/api/services/provider-search.service";
import { useCurrentUser } from "@/features/home/hooks/use-current-user";

export function useProviderSearch(
  query: string,
  page = 0,
  categoryId?: string,
  serviceItemId?: string,
) {
  const currentUser = useCurrentUser();

  const normalizedQuery = query.trim();

  const city = currentUser.data?.city?.trim();
  const state = currentUser.data?.state?.trim();
  const country = currentUser.data?.country?.trim();

  const hasSearchCriteria = Boolean(
    normalizedQuery || categoryId || serviceItemId,
  );

  return useQuery({
    queryKey: [
      "providers",
      "search",
      normalizedQuery,
      page,
      categoryId ?? null,
      serviceItemId ?? null,
      city ?? null,
      state ?? null,
      country ?? null,
    ],

    queryFn: () =>
      searchProviders({
        query: normalizedQuery || undefined,
        categoryId,
        serviceItemId,
        page,
        size: 10,
        sort: "relevance",
        active: true,
        city: city || undefined,
        state: state || undefined,
        country: country || undefined,
      }),

    enabled: hasSearchCriteria && !currentUser.isLoading,

    staleTime: 30 * 1000,
    retry: 1,
  });
}
