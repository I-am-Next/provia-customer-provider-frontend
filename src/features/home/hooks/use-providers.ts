"use client";

import { useQuery } from "@tanstack/react-query";

import { searchProviders } from "@/api/services/provider-search.service";
import { useCurrentUser } from "./use-current-user";

export const useProviders = () => {
  const { data: user, isLoading: isUserLoading } = useCurrentUser();

  const city = user?.city?.trim() || undefined;
  const state = user?.state?.trim() || undefined;
  const country = user?.country?.trim() || undefined;

  return useQuery({
    queryKey: [
      "providers",
      "recommended",
      city ?? null,
      state ?? null,
      country ?? null,
    ],

    queryFn: () =>
      searchProviders({
        page: 0,
        size: 3,
        sort: "relevance",
        active: true,
        city,
        state,
        country,
      }),

    enabled: !isUserLoading,

    staleTime: 60 * 1000,
    retry: 1,
  });
};
