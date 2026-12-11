"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { providerService } from "@/api/services/provider.service";

export const providerCredentialKeys = {
  all: ["provider-credentials"] as const,

  qualifications: () =>
    [...providerCredentialKeys.all, "qualifications"] as const,

  certifications: () =>
    [...providerCredentialKeys.all, "certifications"] as const,
};

export function useProviderQualifications() {
  return useQuery({
    queryKey: providerCredentialKeys.qualifications(),
    queryFn: () => providerService.getMyQualifications(),
    staleTime: 60 * 1000,
  });
}

export function useProviderCertifications() {
  return useQuery({
    queryKey: providerCredentialKeys.certifications(),
    queryFn: () => providerService.getMyCertifications(),
    staleTime: 60 * 1000,
  });
}

export function useCreateQualification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: providerService.createQualification,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: providerCredentialKeys.qualifications(),
      });
    },
  });
}

export function useUpdateQualification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      qualificationId,
      request,
    }: {
      qualificationId: string;
      request: Parameters<typeof providerService.updateQualification>[1];
    }) => providerService.updateQualification(qualificationId, request),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: providerCredentialKeys.qualifications(),
      });
    },
  });
}

export function useDeleteQualification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: providerService.deleteQualification,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: providerCredentialKeys.qualifications(),
      });
    },
  });
}

export function useCreateCertification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: providerService.createCertification,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: providerCredentialKeys.certifications(),
      });
    },
  });
}

export function useUpdateCertification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      certificationId,
      request,
    }: {
      certificationId: string;
      request: Parameters<typeof providerService.updateCertification>[1];
    }) => providerService.updateCertification(certificationId, request),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: providerCredentialKeys.certifications(),
      });
    },
  });
}

export function useDeleteCertification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: providerService.deleteCertification,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: providerCredentialKeys.certifications(),
      });
    },
  });
}
