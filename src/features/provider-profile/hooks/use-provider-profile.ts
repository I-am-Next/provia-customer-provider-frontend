"use client";

import { useQuery } from "@tanstack/react-query";

import { providerService } from "@/api/services/provider.service";
import type { PublicProviderProfile } from "@/api/types/provider";

export const providerProfileKeys = {
  all: ["provider-profile"] as const,
  mine: () => [...providerProfileKeys.all, "mine"] as const,
};

export function useProviderProfile() {
  return useQuery({
    queryKey: providerProfileKeys.mine(),

    queryFn: async () => {
      const profile = await providerService.getMyProfile();

      let publicProfile: PublicProviderProfile | null = null;

      try {
        publicProfile = await providerService.getPublicProviderProfile(
          profile.id,
        );
      } catch {
        // Public profile information is supplementary.
        // Keep the authenticated owner profile available.
      }

      return {
        profile,
        publicProfile,
      };
    },

    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 1,
  });
}
