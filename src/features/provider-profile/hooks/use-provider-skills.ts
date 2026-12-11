"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { providerService } from "@/api/services/provider.service";
import type { CreateProviderSkillRequest } from "@/api/types/provider";

export const providerSkillKeys = {
  all: ["provider-skills"] as const,
  mine: () => [...providerSkillKeys.all, "mine"] as const,
};

export function useMyProviderSkills() {
  return useQuery({
    queryKey: providerSkillKeys.mine(),
    queryFn: providerService.getMySkills,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: true,
    retry: 1,
  });
}

export function useRegisterProviderSkill() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreateProviderSkillRequest) =>
      providerService.registerSkill(request),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: providerSkillKeys.all,
      });
    },
  });
}
