"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileCheck2,
  LoaderCircle,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
  AlertCircle,
  Search,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { catalogService } from "@/api/services/catalog.service";
import { providerService } from "@/api/services/provider.service";

import type { CatalogCategory, CatalogSkill } from "@/api/types/catalog";
import type {
  ProviderSkill,
  ProviderSkillAssessment,
  ProviderSkillStatus,
  SkillAssessmentStatus,
  SkillAssessmentType,
} from "@/api/types/provider";

import { useProviderProfile } from "@/features/provider-profile/hooks/use-provider-profile";
import { useCatalogCategories } from "@/features/home/hooks/use-catalog-categories";

import {
  useMyProviderSkills,
  useRegisterProviderSkill,
} from "@/features/provider-profile/hooks/use-provider-skills";

import {
  useProviderSkillAssessments,
  useRequestSkillAssessment,
  useRequestSkillReassessment,
} from "@/features/provider-profile/hooks/use-provider-skill-assessments";

/* =========================================================
   Configuration
   ========================================================= */

const ASSESSMENT_TYPES: {
  value: SkillAssessmentType;
  label: string;
  description: string;
}[] = [
  {
    value: "PRACTICAL",
    label: "Practical assessment",
    description: "Demonstrate your skills through a practical assessment.",
  },
  {
    value: "PRACTICAL_AND_INTERVIEW",
    label: "Practical + interview",
    description: "Demonstrate your skills and discuss your experience.",
  },
  {
    value: "PRACTICAL_AND_DOCUMENT_REVIEW",
    label: "Practical + document review",
    description: "Practical assessment alongside supporting documents.",
  },
];

const STATUS_CONFIG: Record<
  SkillAssessmentStatus,
  {
    label: string;
    className: string;
    description: string;
  }
> = {
  PENDING_SCHEDULING: {
    label: "Pending scheduling",
    className: "border-[#69552F] bg-[#30291D] text-[#E5C88C]",
    description: "Your request has been submitted and is awaiting scheduling.",
  },
  SCHEDULED: {
    label: "Scheduled",
    className: "border-[#315A70] bg-[#142B36] text-[#A8D6E8]",
    description: "Your assessment has been scheduled.",
  },
  IN_PROGRESS: {
    label: "In progress",
    className: "border-[#65532F] bg-[#30291D] text-[#E7CA8D]",
    description: "Your skill assessment is currently in progress.",
  },
  VERIFIED: {
    label: "Verified",
    className: "border-[#285B45] bg-[#153629] text-[#A9D5B8]",
    description: "Your assessed skills have been verified.",
  },
  REJECTED: {
    label: "Not verified",
    className: "border-[#653C3A] bg-[#301E1D] text-[#E5AAA3]",
    description:
      "This assessment was not approved. Review the assessor's notes.",
  },
  REASSESSMENT_REQUIRED: {
    label: "Reassessment required",
    className: "border-[#69552F] bg-[#30291D] text-[#E5C88C]",
    description: "The assessor has requested another assessment.",
  },
};

const INITIAL_ASSESSMENT_STATUSES: ProviderSkillStatus[] = [
  "PENDING_VERIFICATION",
  "CATALOG_APPROVED",
];

type ProposedSkillDraft = {
  id: string;
  name: string;
  description: string;
};

type SkillRegistrationResult = {
  registered: number;
  proposed: number;
  assessmentRequested: boolean;
};

function normalize(value: string | null | undefined): string {
  return (value ?? "").trim().toLocaleLowerCase();
}

function formatDate(value: string | null | undefined) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatDateTime(value: string | null | undefined) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function getSkillName(skill: ProviderSkill): string {
  return skill.proposedSkillName ?? "Catalogue skill";
}

function StatusBadge({ status }: { status: SkillAssessmentStatus }) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[10px] font-semibold ${config.className}`}
    >
      {config.label}
    </span>
  );
}

/* =========================================================
   Assessment history card
   ========================================================= */

function AssessmentCard({
  assessment,
  providerSkills,
  onReassess,
  reassessmentPending,
}: {
  assessment: ProviderSkillAssessment;
  providerSkills: ProviderSkill[];
  onReassess: (assessment: ProviderSkillAssessment) => void;
  reassessmentPending: boolean;
}) {
  const config = STATUS_CONFIG[assessment.status];

  const skillNames = useMemo(() => {
    const skillMap = new Map(
      providerSkills.map((skill) => [skill.id, getSkillName(skill)]),
    );

    if (assessment.providerSkillIds?.length) {
      return assessment.providerSkillIds.map(
        (id) => skillMap.get(id) ?? "Registered skill",
      );
    }

    return assessment.assessedSkills ?? [];
  }, [assessment.assessedSkills, assessment.providerSkillIds, providerSkills]);

  return (
    <article className="rounded-[21px] border border-[#193F32] bg-[#09241D] p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#15392D] text-[#A8C9B2]">
            <ShieldCheck size={20} />
          </span>

          <div className="min-w-0">
            <h3 className="text-[13px] font-semibold text-[#EAF1EB]">
              Skill assessment
            </h3>

            <p className="mt-1 text-[10px] text-[#829F90]">
              Requested {formatDate(assessment.createdAt) ?? "Date unavailable"}
            </p>
          </div>
        </div>

        <StatusBadge status={assessment.status} />
      </div>

      <p className="mt-4 text-[11px] leading-5 text-[#A0B8A8]">
        {config.description}
      </p>

      <div className="mt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#789887]">
          Skills submitted
        </p>

        <div className="mt-2 flex flex-wrap gap-2">
          {skillNames.length > 0 ? (
            skillNames.map((skill, index) => (
              <span
                key={`${assessment.id}-${index}`}
                className="rounded-full border border-[#28513E] bg-[#102F24] px-3 py-1.5 text-[10px] font-medium text-[#C4D8CA]"
              >
                {skill}
              </span>
            ))
          ) : (
            <span className="text-[10px] text-[#829E8E]">
              Skill details unavailable
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
        {assessment.scheduledAt && (
          <div className="flex min-w-0 items-start gap-2">
            <CalendarDays
              size={14}
              className="mt-0.5 shrink-0 text-[#91B6A0]"
            />
            <div className="min-w-0">
              <p className="text-[10px] text-[#789887]">Scheduled for</p>
              <p className="mt-1 break-words text-[11px] text-[#D5E3D8]">
                {formatDateTime(assessment.scheduledAt)}
              </p>
            </div>
          </div>
        )}

        {assessment.startedAt && (
          <div className="flex min-w-0 items-start gap-2">
            <Clock3 size={14} className="mt-0.5 shrink-0 text-[#91B6A0]" />
            <div className="min-w-0">
              <p className="text-[10px] text-[#789887]">Started</p>
              <p className="mt-1 break-words text-[11px] text-[#D5E3D8]">
                {formatDateTime(assessment.startedAt)}
              </p>
            </div>
          </div>
        )}

        {assessment.completedAt && (
          <div className="flex min-w-0 items-start gap-2">
            <Check size={14} className="mt-0.5 shrink-0 text-[#91B6A0]" />
            <div className="min-w-0">
              <p className="text-[10px] text-[#789887]">Completed</p>
              <p className="mt-1 break-words text-[11px] text-[#D5E3D8]">
                {formatDateTime(assessment.completedAt)}
              </p>
            </div>
          </div>
        )}

        {assessment.reassessmentDueDate && (
          <div className="flex min-w-0 items-start gap-2">
            <CalendarDays
              size={14}
              className="mt-0.5 shrink-0 text-[#D5B878]"
            />
            <div className="min-w-0">
              <p className="text-[10px] text-[#BCA575]">
                Reassessment due date
              </p>
              <p className="mt-1 break-words text-[11px] text-[#E5D5AF]">
                {formatDate(assessment.reassessmentDueDate)}
              </p>
            </div>
          </div>
        )}
      </div>

      {assessment.assessmentNotes && (
        <div className="mt-4 rounded-xl border border-[#31503F] bg-[#071E18] p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#89AA96]">
            Assessor feedback
          </p>

          <p className="mt-2 whitespace-pre-wrap break-words text-[11px] leading-5 text-[#C2D2C7]">
            {assessment.assessmentNotes}
          </p>
        </div>
      )}

      {assessment.status === "REASSESSMENT_REQUIRED" && (
        <button
          type="button"
          disabled={reassessmentPending || !assessment.providerSkillIds?.length}
          onClick={() => onReassess(assessment)}
          className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#6A5835] bg-[#30291D] px-4 text-[11px] font-semibold text-[#E5CA91] transition hover:bg-[#403622] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {reassessmentPending ? (
            <LoaderCircle size={15} className="animate-spin" />
          ) : (
            <RefreshCw size={15} />
          )}
          Request reassessment
        </button>
      )}
    </article>
  );
}

/* =========================================================
   Main page
   ========================================================= */

export default function ProviderSkillVerification() {
  const profileQuery = useProviderProfile();
  const categoriesQuery = useCatalogCategories();
  const providerSkillsQuery = useMyProviderSkills();
  const assessmentsQuery = useProviderSkillAssessments();

  const registerSkill = useRegisterProviderSkill();
  const requestAssessment = useRequestSkillAssessment();
  const requestReassessment = useRequestSkillReassessment();

  const profile = profileQuery.data?.profile;
  const categories = categoriesQuery.data ?? [];
  const providerSkills = providerSkillsQuery.data ?? [];
  const assessments = assessmentsQuery.data ?? [];

  const [categoryId, setCategoryId] = useState("");

  const [assessmentType, setAssessmentType] =
    useState<SkillAssessmentType>("PRACTICAL");

  const [catalogSearch, setCatalogSearch] = useState("");
  const [selectedCatalogSkillIds, setSelectedCatalogSkillIds] = useState<
    string[]
  >([]);

  const [proposalName, setProposalName] = useState("");
  const [proposalDescription, setProposalDescription] = useState("");
  const [proposedSkills, setProposedSkills] = useState<ProposedSkillDraft[]>(
    [],
  );

  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  /* -------------------------------------------------------
     Resolve provider category
     ------------------------------------------------------- */

  const matchedProfileCategory = useMemo(() => {
    if (!profile?.category) return undefined;

    const profileCategory = normalize(profile.category);

    return categories.find(
      (category) =>
        normalize(category.name) === profileCategory ||
        category.id.toLowerCase() === profileCategory,
    );
  }, [categories, profile?.category]);

  useEffect(() => {
    if (!categoryId && matchedProfileCategory) {
      setCategoryId(matchedProfileCategory.id);
    }
  }, [categoryId, matchedProfileCategory]);

  const selectedCategory = categories.find(
    (category) => category.id === categoryId,
  );

  /* -------------------------------------------------------
     Load canonical skills for the selected category
     ------------------------------------------------------- */

  const catalogSkillsQuery = useQuery({
    queryKey: ["catalog", "category-skills", categoryId],
    queryFn: () => catalogService.getCategorySkills(categoryId),
    enabled: Boolean(categoryId),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const catalogSkills = catalogSkillsQuery.data ?? [];

  const filteredCatalogSkills = useMemo(() => {
    const search = normalize(catalogSearch);

    if (!search) return catalogSkills;

    return catalogSkills.filter(
      (skill) =>
        normalize(skill.name).includes(search) ||
        normalize(skill.description).includes(search),
    );
  }, [catalogSkills, catalogSearch]);

  /* -------------------------------------------------------
     Existing provider skills
     ------------------------------------------------------- */

  const providerSkillByCatalogId = useMemo(
    () =>
      new Map(
        providerSkills
          .filter((skill) => skill.skillId)
          .map((skill) => [skill.skillId!, skill]),
      ),
    [providerSkills],
  );

  const providerSkillById = useMemo(
    () => new Map(providerSkills.map((skill) => [skill.id, skill])),
    [providerSkills],
  );

  const verifiedCount = assessments.filter(
    (assessment) => assessment.status === "VERIFIED",
  ).length;

  const pendingCount = assessments.filter((assessment) =>
    ["PENDING_SCHEDULING", "SCHEDULED", "IN_PROGRESS"].includes(
      assessment.status,
    ),
  ).length;

  const isRegistering = registerSkill.isPending;
  const isSubmittingAssessment = requestAssessment.isPending;

  const isSubmitting = isRegistering || isSubmittingAssessment;

  /* -------------------------------------------------------
     Category selection
     ------------------------------------------------------- */

  function handleCategoryChange(value: string) {
    setCategoryId(value);

    // Selections belong to the previous category.
    setSelectedCatalogSkillIds([]);
    setCatalogSearch("");
    setFormError(null);
    setSuccessMessage(null);
  }

  /* -------------------------------------------------------
     Catalogue skill selection
     ------------------------------------------------------- */

  function toggleCatalogSkill(skill: CatalogSkill) {
    setFormError(null);
    setSuccessMessage(null);

    const existing = providerSkillByCatalogId.get(skill.id);

    if (existing && !INITIAL_ASSESSMENT_STATUSES.includes(existing.status)) {
      return;
    }

    setSelectedCatalogSkillIds((current) => {
      if (current.includes(skill.id)) {
        return current.filter((id) => id !== skill.id);
      }

      if (current.length >= 30) {
        setFormError("You can select a maximum of 30 skills.");
        return current;
      }

      return [...current, skill.id];
    });
  }

  function removeCatalogSkill(skillId: string) {
    setSelectedCatalogSkillIds((current) =>
      current.filter((id) => id !== skillId),
    );
  }

  /* -------------------------------------------------------
     New skill proposals
     ------------------------------------------------------- */

  function addProposedSkill() {
    setFormError(null);
    setSuccessMessage(null);

    const name = proposalName.trim();
    const description = proposalDescription.trim();

    if (!categoryId) {
      setFormError("Select the category this proposed skill belongs to.");
      return;
    }

    if (!name) {
      setFormError("Enter the name of the skill you want to propose.");
      return;
    }

    if (name.length > 150) {
      setFormError("A proposed skill name cannot exceed 150 characters.");
      return;
    }

    if (description.length > 1000) {
      setFormError("The skill description cannot exceed 1,000 characters.");
      return;
    }

    const alreadyInDraft = proposedSkills.some(
      (skill) => normalize(skill.name) === normalize(name),
    );

    const alreadyRegistered = providerSkills.some(
      (skill) =>
        normalize(skill.proposedSkillName) === normalize(name) &&
        skill.categoryId === categoryId,
    );

    const alreadyInCatalogue = catalogSkills.some(
      (skill) => normalize(skill.name) === normalize(name),
    );

    if (alreadyInDraft || alreadyRegistered) {
      setFormError("You have already added or registered this skill.");
      return;
    }

    if (alreadyInCatalogue) {
      setFormError(
        "This skill already exists in the catalogue. Select it from the catalogue skills instead.",
      );
      return;
    }

    if (proposedSkills.length + selectedCatalogSkillIds.length >= 30) {
      setFormError("You can submit a maximum of 30 skills at a time.");
      return;
    }

    setProposedSkills((current) => [
      ...current,
      {
        id: `${Date.now()}-${current.length}`,
        name,
        description,
      },
    ]);

    setProposalName("");
    setProposalDescription("");
  }

  function removeProposedSkill(id: string) {
    setProposedSkills((current) => current.filter((skill) => skill.id !== id));
  }

  /* -------------------------------------------------------
     Submit registrations and assessment
     ------------------------------------------------------- */

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setFormError(null);
    setSuccessMessage(null);

    if (!categoryId) {
      setFormError("Select a service category before adding skills.");
      return;
    }

    if (selectedCatalogSkillIds.length === 0 && proposedSkills.length === 0) {
      setFormError(
        "Select at least one catalogue skill or add a proposed skill.",
      );
      return;
    }

    const registeredProviderSkillIds: string[] = [];
    let proposedCount = 0;

    try {
      /*
       * 1. Register proposed skills.
       *
       * These are submitted to Provider Service for catalogue review.
       * They are deliberately NOT sent to the assessment endpoint.
       */
      for (const proposedSkill of proposedSkills) {
        await registerSkill.mutateAsync({
          categoryId,
          proposedSkillName: proposedSkill.name,
          description: proposedSkill.description || undefined,
        });

        proposedCount += 1;
      }

      /*
       * 2. Resolve catalogue selections to ProviderSkill IDs.
       *
       * Catalogue skill IDs and ProviderSkill IDs are different.
       * The assessment endpoint requires ProviderSkill IDs.
       */
      for (const catalogSkillId of selectedCatalogSkillIds) {
        const existing = providerSkillByCatalogId.get(catalogSkillId);

        if (existing) {
          if (!INITIAL_ASSESSMENT_STATUSES.includes(existing.status)) {
            throw new Error(
              `${existing.proposedSkillName ?? "A selected skill"} is not eligible for an initial assessment.`,
            );
          }

          registeredProviderSkillIds.push(existing.id);
          continue;
        }

        const catalogSkill = catalogSkills.find(
          (skill) => skill.id === catalogSkillId,
        );

        if (!catalogSkill) {
          throw new Error(
            "One of the selected catalogue skills is no longer available. Refresh the catalogue and try again.",
          );
        }

        const registered = await registerSkill.mutateAsync({
          categoryId,
          skillId: catalogSkill.id,
          description: catalogSkill.description ?? undefined,
        });

        registeredProviderSkillIds.push(registered.id);
      }

      /*
       * 3. Request assessment only for eligible registered skills.
       *
       * Proposed skills are excluded until catalogue approval.
       */
      let assessmentRequested = false;

      if (registeredProviderSkillIds.length > 0) {
        await requestAssessment.mutateAsync({
          assessmentType,
          providerSkillIds: registeredProviderSkillIds,
        });

        assessmentRequested = true;
      }

      setSelectedCatalogSkillIds([]);
      setProposedSkills([]);
      setProposalName("");
      setProposalDescription("");

      if (assessmentRequested && proposedCount > 0) {
        setSuccessMessage(
          `Your assessment request has been submitted. ${proposedCount} new skill proposal(s) have also been sent for catalogue review.`,
        );
      } else if (assessmentRequested) {
        setSuccessMessage(
          "Your skill verification request has been submitted successfully.",
        );
      } else {
        setSuccessMessage(
          `${proposedCount} skill proposal(s) have been submitted for catalogue review. You can request verification after they are approved.`,
        );
      }

      await Promise.all([
        providerSkillsQuery.refetch(),
        assessmentsQuery.refetch(),
      ]);
    } catch (error) {
      console.error("Skill registration or assessment request failed.", error);

      setFormError(
        error instanceof Error
          ? error.message
          : "We couldn't submit your skills. Please try again.",
      );

      await providerSkillsQuery.refetch();
    }
  }

  /* -------------------------------------------------------
     Reassessment
     ------------------------------------------------------- */

  async function handleReassessment(assessment: ProviderSkillAssessment) {
    setFormError(null);
    setSuccessMessage(null);

    const providerSkillIds = assessment.providerSkillIds ?? [];

    if (providerSkillIds.length === 0) {
      setFormError(
        "The registered skill IDs for this assessment are unavailable. Please refresh your assessment history.",
      );
      return;
    }

    try {
      await requestReassessment.mutateAsync({
        assessmentId: assessment.id,
        providerSkillIds,
      });

      setSuccessMessage(
        "Your reassessment request has been submitted successfully.",
      );

      await assessmentsQuery.refetch();
    } catch (error) {
      console.error("Skill reassessment failed.", error);

      setFormError(
        error instanceof Error
          ? error.message
          : "We couldn't submit the reassessment. It may already have been requested.",
      );
    }
  }

  /* -------------------------------------------------------
     Loading and error states
     ------------------------------------------------------- */

  const profileLoading = profileQuery.isLoading;
  const categoriesLoading = categoriesQuery.isLoading;
  const skillsLoading = providerSkillsQuery.isLoading;

  const categoryLoading = profileLoading || categoriesLoading;

  const selectedCount = selectedCatalogSkillIds.length + proposedSkills.length;

  const catalogUnavailable = Boolean(categoryId) && catalogSkillsQuery.isError;

  /* =======================================================
     Render
     ======================================================= */

  return (
    <main className="w-full min-w-0 px-4 pb-10 pt-5 sm:px-5">
      <Link
        href="/providers/profile"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#A5BDAE] transition hover:text-[#D6E7DB]"
      >
        <ArrowLeft size={15} />
        Back to profile
      </Link>

      <header className="mb-6 mt-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#82AD95]">
          Professional credentials
        </p>

        <h1 className="mt-2 text-[27px] font-bold tracking-[-0.04em] text-[#F0F4EF]">
          Skill verification
        </h1>

        <p className="mt-2 text-[12px] leading-5 text-[#91A99B]">
          Register the professional skills you offer and request verification
          from the Provia team.
        </p>
      </header>

      {/* Introduction */}
      <section className="relative overflow-hidden rounded-[22px] border border-[#28513E] bg-[linear-gradient(145deg,#12372A,#0B291F)] p-5">
        <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#72B38C]/[0.10] blur-3xl" />

        <div className="relative flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1A4935] text-[#B7D6C0]">
            <ShieldCheck size={22} />
          </span>

          <div className="min-w-0">
            <h2 className="text-[14px] font-semibold text-[#EDF3EE]">
              Get your skills recognised
            </h2>

            <p className="mt-2 text-[11px] leading-5 text-[#A9C1B1]">
              Select an existing skill from the Provia catalogue or propose a
              new one. Proposed skills must be approved by the catalogue team
              before they can be assessed.
            </p>
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-[18px] border border-[#193F32] bg-[#09241D] p-4">
          <div className="flex items-center gap-2 text-[#A4C5AF]">
            <Award size={16} />
            <span className="text-[10px]">Verified assessments</span>
          </div>

          <p className="mt-3 text-[25px] font-bold text-[#EDF3EE]">
            {assessmentsQuery.isLoading ? "—" : verifiedCount}
          </p>
        </div>

        <div className="rounded-[18px] border border-[#193F32] bg-[#09241D] p-4">
          <div className="flex items-center gap-2 text-[#D5B878]">
            <Clock3 size={16} />
            <span className="text-[10px]">Active requests</span>
          </div>

          <p className="mt-3 text-[25px] font-bold text-[#EDF3EE]">
            {assessmentsQuery.isLoading ? "—" : pendingCount}
          </p>
        </div>
      </section>

      {/* Registered category */}
      <section className="mt-6 rounded-[20px] border border-[#193F32] bg-[#09241D] p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#789887]">
              Service category
            </p>

            <p className="mt-1 text-[11px] text-[#91A99B]">
              Skills and proposals will be linked to this category.
            </p>
          </div>

          {matchedProfileCategory && (
            <span className="rounded-full border border-[#285B45] bg-[#153629] px-2.5 py-1 text-[9px] font-semibold text-[#A9D5B8]">
              Profile category
            </span>
          )}
        </div>

        {categoryLoading ? (
          <div className="mt-3 h-12 animate-pulse rounded-xl bg-white/[0.05]" />
        ) : categoriesQuery.isError ? (
          <div className="mt-3 rounded-xl border border-[#633B38] bg-[#2B1C1C] p-3">
            <p className="text-[11px] text-[#E9C2BC]">
              We couldn't load the service categories. You need an active
              category to register a skill.
            </p>

            <button
              type="button"
              onClick={() => void categoriesQuery.refetch()}
              className="mt-2 text-[11px] font-semibold text-[#E9B6AD]"
            >
              Try again
            </button>
          </div>
        ) : categories.length === 0 ? (
          <p className="mt-3 text-[11px] text-[#D5B878]">
            There are currently no active service categories available.
          </p>
        ) : (
          <div className="relative mt-3">
            <select
              value={categoryId}
              onChange={(event) => handleCategoryChange(event.target.value)}
              className="h-12 w-full appearance-none rounded-xl border border-[#315743] bg-[#071F18] px-3 pr-10 text-[12px] text-[#E3ECE5] outline-none focus:border-[#6BA783]"
            >
              <option value="">Choose a service category</option>

              {categories.map((category: CatalogCategory) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8EA99A]"
            />
          </div>
        )}

        {profile?.category && !matchedProfileCategory && !categoryLoading && (
          <p className="mt-2 flex items-start gap-2 text-[10px] leading-5 text-[#D5B878]">
            <AlertCircle size={13} className="mt-0.5 shrink-0" />
            Your profile category could not be matched automatically. Choose the
            appropriate catalogue category above.
          </p>
        )}

        {selectedCategory && (
          <p className="mt-2 flex items-center gap-2 text-[10px] text-[#9FC4AA]">
            <CheckCircle2 size={13} />
            Skills will be linked to {selectedCategory.name}.
          </p>
        )}
      </section>

      {/* Registration and verification form */}
      <section className="mt-6 rounded-[22px] border border-[#1D4937] bg-[#09241D] p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-[#A8C9B2]" />

          <h2 className="text-[15px] font-semibold text-[#EAF1EB]">
            Add professional skills
          </h2>
        </div>

        <p className="mt-2 text-[11px] leading-5 text-[#91A99B]">
          Choose existing skills or suggest skills that are not yet listed.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          {/* Assessment type */}
          <div>
            <label
              htmlFor="assessmentType"
              className="text-[11px] font-semibold text-[#C8D9CD]"
            >
              Assessment method
            </label>

            <div className="relative mt-2">
              <select
                id="assessmentType"
                value={assessmentType}
                onChange={(event) =>
                  setAssessmentType(event.target.value as SkillAssessmentType)
                }
                className="h-12 w-full appearance-none rounded-xl border border-[#315743] bg-[#071F18] px-3 pr-10 text-[11px] text-[#E3ECE5] outline-none transition focus:border-[#6BA783]"
              >
                {ASSESSMENT_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8EA99A]"
              />
            </div>

            <p className="mt-2 text-[10px] leading-5 text-[#829E8E]">
              {
                ASSESSMENT_TYPES.find((type) => type.value === assessmentType)
                  ?.description
              }
            </p>
          </div>

          {/* Catalogue skills */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label className="text-[11px] font-semibold text-[#C8D9CD]">
                Choose from the catalogue
              </label>

              <span className="text-[10px] text-[#789887]">
                {selectedCatalogSkillIds.length} selected
              </span>
            </div>

            <div className="relative mt-2">
              <Search
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#829E8E]"
              />

              <input
                value={catalogSearch}
                onChange={(event) => setCatalogSearch(event.target.value)}
                disabled={!categoryId || catalogSkillsQuery.isError}
                placeholder="Search available skills..."
                className="h-11 w-full rounded-xl border border-[#315743] bg-[#071F18] pl-10 pr-3 text-[11px] text-[#E3ECE5] outline-none placeholder:text-[#637E70] focus:border-[#6BA783] disabled:opacity-50"
              />
            </div>

            {!categoryId ? (
              <div className="mt-3 rounded-xl border border-dashed border-[#315343] bg-[#081F19] p-4">
                <p className="text-[11px] leading-5 text-[#91A99B]">
                  Select a service category to see its catalogue skills. You can
                  still propose a new skill once a category is selected.
                </p>
              </div>
            ) : catalogSkillsQuery.isLoading ? (
              <div className="mt-3 space-y-2">
                <div className="h-14 animate-pulse rounded-xl bg-white/[0.04]" />
                <div className="h-14 animate-pulse rounded-xl bg-white/[0.04]" />
                <div className="h-14 animate-pulse rounded-xl bg-white/[0.04]" />
              </div>
            ) : catalogUnavailable ? (
              <div className="mt-3 rounded-xl border border-[#633B38] bg-[#2B1C1C] p-3">
                <p className="text-[11px] leading-5 text-[#E9C2BC]">
                  The catalogue skills could not be loaded. You can still
                  propose a new skill below.
                </p>

                <button
                  type="button"
                  onClick={() => void catalogSkillsQuery.refetch()}
                  className="mt-2 text-[11px] font-semibold text-[#E9B6AD]"
                >
                  Retry catalogue request
                </button>
              </div>
            ) : catalogSkills.length === 0 ? (
              <div className="mt-3 rounded-xl border border-dashed border-[#315343] bg-[#081F19] p-4">
                <p className="text-[11px] leading-5 text-[#91A99B]">
                  No active canonical skills have been added to this category
                  yet. You can propose a new skill below.
                </p>
              </div>
            ) : filteredCatalogSkills.length === 0 ? (
              <p className="mt-3 rounded-xl bg-[#081F19] p-4 text-[11px] text-[#91A99B]">
                No catalogue skills match your search.
              </p>
            ) : (
              <div className="mt-3 max-h-[300px] space-y-2 overflow-y-auto pr-1">
                {filteredCatalogSkills.map((skill) => {
                  const existing = providerSkillByCatalogId.get(skill.id);

                  const eligible =
                    existing &&
                    INITIAL_ASSESSMENT_STATUSES.includes(existing.status);

                  const isSelected = selectedCatalogSkillIds.includes(skill.id);

                  const unavailable = Boolean(existing && !eligible);

                  return (
                    <button
                      key={skill.id}
                      type="button"
                      disabled={unavailable || !categoryId}
                      onClick={() => toggleCatalogSkill(skill)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                        isSelected
                          ? "border-[#4B9667] bg-[#153B2B]"
                          : "border-[#244A38] bg-[#071F18] hover:border-[#47785A]"
                      } disabled:cursor-not-allowed disabled:opacity-60`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          isSelected
                            ? "border-[#00D879] bg-[#00C96B] text-[#03140F]"
                            : "border-[#456D55] text-transparent"
                        }`}
                      >
                        <Check size={13} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-[12px] font-semibold text-[#E3ECE5]">
                          {skill.name}
                        </span>

                        {skill.description && (
                          <span className="mt-1 block text-[10px] leading-5 text-[#829E8E]">
                            {skill.description}
                          </span>
                        )}

                        {existing && (
                          <span className="mt-2 block text-[9px] font-medium text-[#9FC4AA]">
                            {eligible
                              ? "Already registered · eligible for assessment"
                              : `Already registered · ${existing.status.replaceAll("_", " ").toLowerCase()}`}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Propose a new skill */}
          <div className="rounded-[18px] border border-[#315743] bg-[#081F19] p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#193A2A] text-[#A8C9B2]">
                <Plus size={18} />
              </span>

              <div className="min-w-0">
                <h3 className="text-[12px] font-semibold text-[#EAF1EB]">
                  Can't find your skill?
                </h3>

                <p className="mt-1 text-[10px] leading-5 text-[#91A99B]">
                  Propose a new skill and link it to the selected service
                  category. The catalogue team will review it.
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="proposedSkillName"
                  className="mb-2 block text-[10px] font-semibold text-[#C8D9CD]"
                >
                  Skill name
                </label>

                <input
                  id="proposedSkillName"
                  value={proposalName}
                  onChange={(event) => setProposalName(event.target.value)}
                  maxLength={150}
                  placeholder="e.g. Solar Panel Installation"
                  disabled={!categoryId}
                  className="h-11 w-full rounded-xl border border-[#315743] bg-[#071F18] px-3 text-[11px] text-[#E3ECE5] outline-none placeholder:text-[#637E70] focus:border-[#6BA783] disabled:opacity-50"
                />

                <p className="mt-1 text-right text-[9px] text-[#789887]">
                  {proposalName.length}/150
                </p>
              </div>

              <div>
                <label
                  htmlFor="proposedSkillDescription"
                  className="mb-2 block text-[10px] font-semibold text-[#C8D9CD]"
                >
                  Description{" "}
                  <span className="font-normal text-[#789887]">(optional)</span>
                </label>

                <textarea
                  id="proposedSkillDescription"
                  value={proposalDescription}
                  onChange={(event) =>
                    setProposalDescription(event.target.value)
                  }
                  maxLength={1000}
                  rows={3}
                  placeholder="Briefly describe the professional work this skill covers..."
                  disabled={!categoryId}
                  className="w-full resize-y rounded-xl border border-[#315743] bg-[#071F18] px-3 py-3 text-[11px] leading-5 text-[#E3ECE5] outline-none placeholder:text-[#637E70] focus:border-[#6BA783] disabled:opacity-50"
                />

                <p className="mt-1 text-right text-[9px] text-[#789887]">
                  {proposalDescription.length}/1000
                </p>
              </div>

              <button
                type="button"
                onClick={addProposedSkill}
                disabled={!categoryId || !proposalName.trim()}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#426A50] bg-[#193A2A] px-3 text-[11px] font-semibold text-[#D1E2D5] transition hover:bg-[#244A35] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus size={15} />
                Add proposed skill
              </button>
            </div>

            <div className="mt-3 flex items-start gap-2 rounded-lg bg-[#30291D]/60 p-3">
              <AlertCircle
                size={13}
                className="mt-0.5 shrink-0 text-[#D5B878]"
              />

              <p className="text-[9px] leading-5 text-[#C7B68F]">
                Proposed skills are sent for catalogue approval. They cannot be
                assessed until the catalogue team approves them.
              </p>
            </div>
          </div>

          {/* Proposed skills queue */}
          {proposedSkills.length > 0 && (
            <div className="rounded-xl border border-[#315D43] bg-[#102F24] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#9FC4AA]">
                  New skill proposals
                </p>

                <span className="text-[10px] text-[#9FC4AA]">
                  {proposedSkills.length} added
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {proposedSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-[#315743] bg-[#0B281E] p-3"
                  >
                    <div className="min-w-0">
                      <p className="break-words text-[11px] font-semibold text-[#E3ECE5]">
                        {skill.name}
                      </p>

                      {skill.description && (
                        <p className="mt-1 break-words text-[10px] leading-5 text-[#91A99B]">
                          {skill.description}
                        </p>
                      )}

                      <p className="mt-2 text-[9px] font-medium text-[#D5B878]">
                        Awaiting catalogue review after submission
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeProposedSkill(skill.id)}
                      aria-label={`Remove ${skill.name}`}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#A7C5AF] hover:bg-white/10"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Selected catalogue skills */}
          {selectedCatalogSkillIds.length > 0 && (
            <div className="rounded-xl border border-[#315D43] bg-[#102F24] p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#9FC4AA]">
                Selected catalogue skills
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {selectedCatalogSkillIds.map((skillId) => {
                  const skill = catalogSkills.find(
                    (item) => item.id === skillId,
                  );

                  return (
                    <span
                      key={skillId}
                      className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#426A50] bg-[#153526] py-1.5 pl-3 pr-2 text-[10px] text-[#D1E3D5]"
                    >
                      <span className="break-words">
                        {skill?.name ?? "Selected skill"}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeCatalogSkill(skillId)}
                        aria-label={`Remove ${skill?.name ?? "selected skill"}`}
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[#A7C5AF] hover:bg-white/10"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between text-[10px] text-[#789887]">
            <span>Total skills being submitted</span>
            <span>{selectedCount}/30</span>
          </div>

          {/* Messages */}
          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-[#633B38] bg-[#2B1C1C] p-3 text-[11px] leading-5 text-[#E3B0A9]"
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              <p>{formError}</p>
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-xl border border-[#285B45] bg-[#153629] p-3 text-[11px] leading-5 text-[#B5D9C0]"
            >
              <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
              <p>{successMessage}</p>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={
              isSubmitting ||
              !categoryId ||
              selectedCount === 0 ||
              selectedCount > 30
            }
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1C5138] px-4 text-[12px] font-semibold text-[#ECF5EE] transition hover:bg-[#246343] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle size={16} className="animate-spin" />
                {registerSkill.isPending
                  ? "Registering skills..."
                  : "Submitting assessment..."}
              </>
            ) : (
              <>
                <ShieldCheck size={16} />
                Submit skills
              </>
            )}
          </button>

          <p className="text-center text-[9px] leading-5 text-[#789887]">
            Catalogue skills will be registered and submitted for assessment.
            New proposals will be sent for catalogue review first.
          </p>
        </form>
      </section>

      {/* Registered skills */}
      <section className="mt-7">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.19em] text-[#82AD95]">
              Your registered skills
            </p>

            <h2 className="mt-1.5 text-[17px] font-semibold text-[#EAF1EB]">
              Skill portfolio
            </h2>
          </div>

          <button
            type="button"
            onClick={() => void providerSkillsQuery.refetch()}
            disabled={providerSkillsQuery.isFetching}
            aria-label="Refresh registered skills"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#28513E] bg-[#102D23] text-[#A7C9B2] disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={providerSkillsQuery.isFetching ? "animate-spin" : ""}
            />
          </button>
        </div>

        {skillsLoading ? (
          <div className="mt-4 h-24 animate-pulse rounded-[20px] bg-white/[0.04]" />
        ) : providerSkillsQuery.isError ? (
          <div className="mt-4 rounded-[20px] border border-[#633B38] bg-[#2B1C1C] p-4">
            <p className="text-[11px] text-[#E9C2BC]">
              Unable to load your registered skills.
            </p>

            <button
              type="button"
              onClick={() => void providerSkillsQuery.refetch()}
              className="mt-2 text-[11px] font-semibold text-[#E9B6AD]"
            >
              Try again
            </button>
          </div>
        ) : providerSkills.length === 0 ? (
          <div className="mt-4 rounded-[20px] border border-dashed border-[#315343] bg-[#081F19] px-5 py-6 text-center">
            <p className="text-[12px] font-semibold text-[#DDE9DF]">
              No registered skills yet
            </p>

            <p className="mx-auto mt-2 max-w-[260px] text-[10px] leading-5 text-[#829E8E]">
              Catalogue registrations and proposed skills will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-2">
            {providerSkills.map((skill) => {
              const canonicalSkill = catalogSkills.find(
                (item) => item.id === skill.skillId,
              );

              const name =
                canonicalSkill?.name ??
                skill.proposedSkillName ??
                "Registered skill";

              const isProposal =
                skill.status === "PROPOSED" ||
                skill.status === "CATALOG_REJECTED";

              return (
                <div
                  key={skill.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#193F32] bg-[#09241D] p-3.5"
                >
                  <div className="min-w-0">
                    <p className="break-words text-[12px] font-semibold text-[#E3ECE5]">
                      {name}
                    </p>

                    <p className="mt-1 text-[10px] text-[#829E8E]">
                      {isProposal ? "Skill proposal" : "Catalogue skill"}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-1 text-[9px] font-semibold ${
                      skill.status === "VERIFIED"
                        ? "border-[#285B45] bg-[#153629] text-[#A9D5B8]"
                        : skill.status === "PROPOSED"
                          ? "border-[#69552F] bg-[#30291D] text-[#E5C88C]"
                          : skill.status === "CATALOG_REJECTED" ||
                              skill.status === "REJECTED" ||
                              skill.status === "SUSPENDED" ||
                              skill.status === "REVOKED"
                            ? "border-[#653C3A] bg-[#301E1D] text-[#E5AAA3]"
                            : "border-[#315743] bg-[#102F24] text-[#B8D6C0]"
                    }`}
                  >
                    {skill.status.replaceAll("_", " ")}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Assessment history */}
      <section className="mt-8">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.19em] text-[#82AD95]">
              Your progress
            </p>

            <h2 className="mt-1.5 text-[17px] font-semibold text-[#EAF1EB]">
              Assessment history
            </h2>
          </div>

          <button
            type="button"
            onClick={() => void assessmentsQuery.refetch()}
            disabled={assessmentsQuery.isFetching}
            aria-label="Refresh assessment history"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#28513E] bg-[#102D23] text-[#A7C9B2] disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={assessmentsQuery.isFetching ? "animate-spin" : ""}
            />
          </button>
        </div>

        {assessmentsQuery.isLoading ? (
          <div className="mt-4 space-y-3">
            <div className="h-44 animate-pulse rounded-[21px] bg-white/[0.04]" />
            <div className="h-44 animate-pulse rounded-[21px] bg-white/[0.04]" />
          </div>
        ) : assessmentsQuery.isError ? (
          <div className="mt-4 rounded-[20px] border border-[#633B38] bg-[#2B1C1C] p-4">
            <p className="text-[12px] font-semibold text-[#E9C2BC]">
              Unable to load your assessment history
            </p>

            <p className="mt-2 text-[11px] leading-5 text-[#C69F98]">
              Your assessment requests have not been changed. Please try again.
            </p>

            <button
              type="button"
              onClick={() => void assessmentsQuery.refetch()}
              className="mt-3 text-[11px] font-semibold text-[#E9B6AD]"
            >
              Try again
            </button>
          </div>
        ) : assessments.length === 0 ? (
          <div className="mt-4 rounded-[21px] border border-dashed border-[#315343] bg-[#081F19] px-5 py-8 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#153629] text-[#A8C9B2]">
              <FileCheck2 size={22} />
            </span>

            <h3 className="mt-4 text-[13px] font-semibold text-[#DDE9DF]">
              No assessments yet
            </h3>

            <p className="mx-auto mt-2 max-w-[250px] text-[11px] leading-5 text-[#829E8E]">
              Your verification requests and their progress will appear here
              once you submit your first request.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {assessments.map((assessment) => (
              <AssessmentCard
                key={assessment.id}
                assessment={assessment}
                providerSkills={providerSkills}
                onReassess={handleReassessment}
                reassessmentPending={requestReassessment.isPending}
              />
            ))}
          </div>
        )}
      </section>

      {/* Verification notice */}
      <div className="mt-7 flex items-start gap-2 rounded-xl border border-[#254535] bg-[#0A2119] p-3.5">
        <ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#9FC4AA]" />

        <p className="text-[10px] leading-5 text-[#91A99B]">
          Only assessments approved by the Provia verification team count as
          verified skills on your public profile. Proposed skills must first be
          approved by the catalogue team. Registering a skill or submitting an
          assessment request does not automatically verify it.
        </p>
      </div>
    </main>
  );
}
