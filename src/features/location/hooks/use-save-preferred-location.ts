"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { userService } from "@/api/services/user.service";
import type { UserLocationUpdateRequest } from "@/api/types/location";
import { currentUserKeys } from "@/features/home/hooks/use-current-user";

export function useSavePreferredLocation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (location: UserLocationUpdateRequest) =>
      userService.updateMyLocation(location),

    onSuccess: (updatedUser) => {
      queryClient.setQueryData(currentUserKeys.profile, updatedUser);

      queryClient.invalidateQueries({
        queryKey: currentUserKeys.profile,
      });
    },
  });
}
