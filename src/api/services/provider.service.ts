import { apiClient } from "../axios/client";

import type {
  CreateProviderCertificationRequest,
  CreateProviderQualificationRequest,
  CreateProviderProfileRequest,
  CreateProviderSkillRequest,
  CreateReassessmentRequest,
  CreateSkillAssessmentRequest,
  OwnerProviderProfile,
  ProviderCertification,
  ProviderQualification,
  ProviderSkill,
  ProviderSkillAssessment,
  PublicProviderProfile,
  UpdateProviderCertificationRequest,
  UpdateProviderIdentityRequest,
  UpdateProviderProfileDetailsRequest,
  UpdateProviderQualificationRequest,
} from "@/api/types/provider";

import type { MediaGallery } from "@/api/types/media";
import type { ProviderReviewsResponse } from "@/api/types/rating";

export const providerService = {
  // =====================================================
  // Authenticated provider profile
  // =====================================================

  async getMyProfile(): Promise<OwnerProviderProfile> {
    const response =
      await apiClient.get<OwnerProviderProfile>("/providers/profile");

    return response.data;
  },

  async updateMyProfile(data: {
    businessName: string;
    category: string;
  }): Promise<OwnerProviderProfile> {
    const response = await apiClient.put<OwnerProviderProfile>(
      "/providers/profile",
      data,
    );

    return response.data;
  },

  async updateProfileDetails(
    data: UpdateProviderProfileDetailsRequest,
  ): Promise<OwnerProviderProfile> {
    const response = await apiClient.patch<OwnerProviderProfile>(
      "/providers/profile/details",
      data,
    );

    return response.data;
  },

  async updateIdentity(
    data: UpdateProviderIdentityRequest,
  ): Promise<OwnerProviderProfile> {
    const response = await apiClient.patch<OwnerProviderProfile>(
      "/providers/profile/identity",
      data,
    );

    return response.data;
  },

  async updateProfilePhoto(mediaId: string): Promise<OwnerProviderProfile> {
    const response = await apiClient.put<OwnerProviderProfile>(
      "/providers/profile/photo",
      null,
      {
        params: { mediaId },
      },
    );

    return response.data;
  },

  // =====================================================
  // Public provider profile
  // =====================================================

  async getProviders(params?: {
    category?: string;
  }): Promise<PublicProviderProfile[]> {
    const response = await apiClient.get<PublicProviderProfile[]>(
      "/providers/profile/public",
      { params },
    );

    return response.data;
  },

  async getPublicProviderProfile(
    providerProfileId: string,
  ): Promise<PublicProviderProfile> {
    const response = await apiClient.get<PublicProviderProfile>(
      `/providers/profile/public/${providerProfileId}`,
    );

    return response.data;
  },

  async getProviderPortfolio(
    providerProfileId: string,
    page = 0,
    size = 24,
  ): Promise<MediaGallery> {
    const response = await apiClient.get<MediaGallery>(
      `/providers/profile/public/${providerProfileId}/portfolio`,
      { params: { page, size } },
    );

    return response.data;
  },

  async getProviderReviews(
    providerProfileId: string,
    page = 0,
    size = 10,
  ): Promise<ProviderReviewsResponse> {
    const response = await apiClient.get<ProviderReviewsResponse>(
      `/providers/profile/public/${providerProfileId}/reviews`,
      { params: { page, size } },
    );

    return response.data;
  },

  async createProviderProfile(
    data: CreateProviderProfileRequest,
  ): Promise<OwnerProviderProfile> {
    const response = await apiClient.post<OwnerProviderProfile>(
      "/providers/profile",
      data,
    );

    return response.data;
  },

  // =====================================================
  // Provider skills
  // =====================================================

  async getMySkills(): Promise<ProviderSkill[]> {
    const response = await apiClient.get<ProviderSkill[]>(
      "/providers/profile/skills",
    );

    return response.data;
  },

  async registerSkill(
    request: CreateProviderSkillRequest,
  ): Promise<ProviderSkill> {
    const response = await apiClient.post<ProviderSkill>(
      "/providers/profile/skills",
      request,
    );

    return response.data;
  },

  // =====================================================
  // Provider qualifications
  // =====================================================

  async getMyQualifications(): Promise<ProviderQualification[]> {
    const response = await apiClient.get<ProviderQualification[]>(
      "/providers/profile/qualifications",
    );

    return response.data;
  },

  async createQualification(
    request: CreateProviderQualificationRequest,
  ): Promise<ProviderQualification> {
    const response = await apiClient.post<ProviderQualification>(
      "/providers/profile/qualifications",
      request,
    );

    return response.data;
  },

  async updateQualification(
    qualificationId: string,
    request: UpdateProviderQualificationRequest,
  ): Promise<ProviderQualification> {
    const response = await apiClient.put<ProviderQualification>(
      `/providers/profile/qualifications/${qualificationId}`,
      request,
    );

    return response.data;
  },

  async deleteQualification(qualificationId: string): Promise<void> {
    await apiClient.delete(
      `/providers/profile/qualifications/${qualificationId}`,
    );
  },

  // =====================================================
  // Provider certifications
  // =====================================================

  async getMyCertifications(): Promise<ProviderCertification[]> {
    const response = await apiClient.get<ProviderCertification[]>(
      "/providers/profile/certifications",
    );

    return response.data;
  },

  async createCertification(
    request: CreateProviderCertificationRequest,
  ): Promise<ProviderCertification> {
    const response = await apiClient.post<ProviderCertification>(
      "/providers/profile/certifications",
      request,
    );

    return response.data;
  },

  async updateCertification(
    certificationId: string,
    request: UpdateProviderCertificationRequest,
  ): Promise<ProviderCertification> {
    const response = await apiClient.put<ProviderCertification>(
      `/providers/profile/certifications/${certificationId}`,
      request,
    );

    return response.data;
  },

  async deleteCertification(certificationId: string): Promise<void> {
    await apiClient.delete(
      `/providers/profile/certifications/${certificationId}`,
    );
  },

  // =====================================================
  // Provider skill assessments
  // =====================================================

  async getMySkillAssessments(): Promise<ProviderSkillAssessment[]> {
    const response = await apiClient.get<ProviderSkillAssessment[]>(
      "/providers/profile/skill-assessments",
    );

    return response.data;
  },

  async getMySkillAssessment(
    assessmentId: string,
  ): Promise<ProviderSkillAssessment> {
    const response = await apiClient.get<ProviderSkillAssessment>(
      `/providers/profile/skill-assessments/${assessmentId}`,
    );

    return response.data;
  },

  async requestSkillAssessment(
    request: CreateSkillAssessmentRequest,
  ): Promise<ProviderSkillAssessment> {
    const response = await apiClient.post<ProviderSkillAssessment>(
      "/providers/profile/skill-assessments",
      request,
    );

    return response.data;
  },

  async requestSkillReassessment(
    assessmentId: string,
    request: CreateReassessmentRequest,
  ): Promise<ProviderSkillAssessment> {
    const response = await apiClient.post<ProviderSkillAssessment>(
      `/providers/profile/skill-assessments/${assessmentId}/reassessments`,
      request,
    );

    return response.data;
  },
};
