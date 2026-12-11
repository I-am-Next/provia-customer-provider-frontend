"use client";

import { useQuery } from "@tanstack/react-query";

import { userService } from "@/api/services/user.service";

export const currentUserKeys = {
  profile: ["current-user"] as const,
};

export function useCurrentUser() {
  return useQuery({
    queryKey: currentUserKeys.profile,
    queryFn: userService.getMyProfile,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 1,
  });
}
