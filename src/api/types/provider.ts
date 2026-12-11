export type ProviderType = "INDIVIDUAL" | "BUSINESS";

export interface CreateProviderProfileRequest {
  providerType: ProviderType;
  firstName?: string | null;
  lastName?: string | null;
  displayName: string;
  businessName?: string | null;
  category: string;
}

export type CredentialVerificationStatus =
  | "NOT_SUBMITTED"
  | "PENDING"
  | "VERIFIED"
  | "REJECTED";

export type SkillAssessmentType =
  | "PRACTICAL"
  | "PRACTICAL_AND_INTERVIEW"
  | "PRACTICAL_AND_DOCUMENT_REVIEW";

export type SkillAssessmentStatus =
  | "PENDING_SCHEDULING"
  | "SCHEDULED"
  | "IN_PROGRESS"
  | "VERIFIED"
  | "REJECTED"
  | "REASSESSMENT_REQUIRED";

export type ProviderSkillStatus =
  | "PROPOSED"
  | "CATALOG_APPROVED"
  | "CATALOG_REJECTED"
  | "PENDING_VERIFICATION"
  | "VERIFIED"
  | "REJECTED"
  | "REASSESSMENT_REQUIRED"
  | "REVOKED"
  | "SUSPENDED";

export interface OwnerProviderProfile {
  id: string;
  providerType: ProviderType;
  firstName: string | null;
  lastName: string | null;
  displayName: string | null;
  businessName: string | null;
  email: string | null;
  category: string | null;
  description: string | null;
  yearsOfExperience: number | null;
  phone: string | null;
  verified: boolean;
  averageRating: number;
  ratingCount: number;
  profilePhotoMediaId: string | null;
  businessLogoMediaId: string | null;
  createdAt: string;
}

export interface PublicProviderProfile {
  id: string;
  providerType: ProviderType;
  firstName: string | null;
  lastName: string | null;
  displayName: string | null;
  businessName: string | null;
  category: string | null;
  description: string | null;
  yearsOfExperience: number | null;
  verified: boolean;
  skillsVerified: boolean;
  verifiedSkills: string[];
  averageRating: number;
  ratingCount: number;
  profilePhotoMediaId: string | null;
  businessLogoMediaId: string | null;
}

export interface UpdateProviderProfileDetailsRequest {
  description?: string | null;
  yearsOfExperience?: number | null;
  phone?: string | null;
}

export interface UpdateProviderIdentityRequest {
  displayName: string;
  firstName?: string | null;
  lastName?: string | null;
  businessName?: string | null;
}

export interface ProviderQualification {
  id: string;
  title: string;
  institution: string;
  fieldOfStudy: string | null;
  dateAwarded: string | null;
  evidenceMediaId: string | null;
  verificationStatus: CredentialVerificationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProviderQualificationRequest {
  title: string;
  institution: string;
  fieldOfStudy?: string | null;
  dateAwarded?: string | null;
  evidenceMediaId?: string | null;
}

export type UpdateProviderQualificationRequest =
  CreateProviderQualificationRequest;

export interface ProviderCertification {
  id: string;
  name: string;
  issuingOrganization: string;
  certificateNumber: string | null;
  dateIssued: string | null;
  expiryDate: string | null;
  evidenceMediaId: string | null;
  verificationStatus: CredentialVerificationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProviderCertificationRequest {
  name: string;
  issuingOrganization: string;
  certificateNumber?: string | null;
  dateIssued?: string | null;
  expiryDate?: string | null;
  evidenceMediaId?: string | null;
}

export type UpdateProviderCertificationRequest =
  CreateProviderCertificationRequest;

/* =========================================================
   Provider skill registration
   ========================================================= */

export interface ProviderSkill {
  id: string;
  categoryId: string;
  skillId: string | null;
  proposedSkillName: string | null;
  description: string | null;
  status: ProviderSkillStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProviderSkillRequest {
  categoryId: string;
  skillId?: string;
  proposedSkillName?: string;
  description?: string;
}

/* =========================================================
   Skill assessments
   ========================================================= */

export interface ProviderSkillAssessment {
  id: string;
  previousAssessmentId: string | null;
  assessedSkills: string[];
  providerSkillIds: string[];
  evidenceMediaIds: string[];
  status: SkillAssessmentStatus;
  assessorUserId: string | null;
  scheduledAt: string | null;
  startedAt: string | null;
  completedAt: string | null;
  assessmentNotes: string | null;
  reassessmentDueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSkillAssessmentRequest {
  assessmentType: SkillAssessmentType;
  providerSkillIds: string[];
}

export interface CreateReassessmentRequest {
  providerSkillIds: string[];
}

/* =========================================================
   Provider services
   ========================================================= */

export type ServiceMode = "ONSITE" | "REMOTE" | "BOTH";

export interface ProviderService {
  id: string;
  providerProfileId: string;
  serviceItemId: string;
  serviceName: string;
  serviceDescription: string;
  categoryName: string;
  price: number;
  active: boolean;
  createdAt: string;
  serviceMode: ServiceMode;
}

export interface CreateProviderServiceRequest {
  serviceItemId: string;
  price: number;
  serviceMode?: ServiceMode;
}

export interface UpdateProviderServiceRequest {
  price: number;
  serviceMode?: ServiceMode;
}
