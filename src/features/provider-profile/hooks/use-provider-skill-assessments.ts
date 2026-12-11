"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { providerService } from "@/api/services/provider.service";

export const providerSkillAssessmentKeys = {
  all: ["provider-skill-assessments"] as const,

  list: () => [...providerSkillAssessmentKeys.all, "list"] as const,

  detail: (assessmentId: string) =>
    [...providerSkillAssessmentKeys.all, "detail", assessmentId] as const,
};

export function useProviderSkillAssessments() {
  return useQuery({
    queryKey: providerSkillAssessmentKeys.list(),
    queryFn: () => providerService.getMySkillAssessments(),
    staleTime: 60 * 1000,
  });
}

export function useProviderSkillAssessment(assessmentId: string) {
  return useQuery({
    queryKey: providerSkillAssessmentKeys.detail(assessmentId),
    queryFn: () => providerService.getMySkillAssessment(assessmentId),
    enabled: Boolean(assessmentId),
  });
}

export function useRequestSkillAssessment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: providerService.requestSkillAssessment,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: providerSkillAssessmentKeys.all,
        }),
        queryClient.invalidateQueries({
          queryKey: ["provider-skills"],
        }),
      ]);
    },
  });
}

export function useRequestSkillReassessment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      assessmentId,
      providerSkillIds,
    }: {
      assessmentId: string;
      providerSkillIds: string[];
    }) =>
      providerService.requestSkillReassessment(assessmentId, {
        providerSkillIds,
      }),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: providerSkillAssessmentKeys.all,
      });
    },
  });
}
