"use client";

import { useState, type FormEvent, type ComponentType } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  CalendarDays,
  FileText,
  GraduationCap,
  Loader2,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";

import type {
  ProviderQualification,
  ProviderCertification,
  CreateProviderQualificationRequest,
  CreateProviderCertificationRequest,
} from "@/api/types/provider";

import { mediaService } from "@/api/services/media.service";

import {
  useProviderQualifications,
  useProviderCertifications,
  useCreateQualification,
  useUpdateQualification,
  useDeleteQualification,
  useCreateCertification,
  useUpdateCertification,
  useDeleteCertification,
} from "../hooks/use-provider-credentials";

type CredentialKind = "qualification" | "certification";

type FormValues = {
  title: string;
  institution: string;
  fieldOfStudy: string;
  certificateNumber: string;
  dateIssued: string;
  expiryDate: string;
};

const initialForm: FormValues = {
  title: "",
  institution: "",
  fieldOfStudy: "",
  certificateNumber: "",
  dateIssued: "",
  expiryDate: "",
};

const inputClass =
  "mt-2 h-11 w-full rounded-xl border border-[#29473B] bg-[#061A14] px-3 text-sm text-[#E7EFE8] outline-none placeholder:text-[#647D70] focus:border-[#649B79]";

function CredentialStatus({
  status,
}: {
  status: ProviderQualification["verificationStatus"];
}) {
  const styles = {
    NOT_SUBMITTED: "border-white/10 bg-white/[0.05] text-[#A7B7AE]",
    PENDING: "border-[#65532D] bg-[#332B1D] text-[#D8BF83]",
    VERIFIED: "border-[#285B45] bg-[#153629] text-[#A9D5B8]",
    REJECTED: "border-[#633A36] bg-[#351F1E] text-[#DCA39B]",
  };

  const labels = {
    NOT_SUBMITTED: "Not submitted",
    PENDING: "Under review",
    VERIFIED: "Verified",
    REJECTED: "Rejected",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

function CredentialCard({
  title,
  subtitle,
  status,
  date,
  hasDocument,
  onEdit,
  onDelete,
  icon: Icon,
}: {
  title: string;
  subtitle: string;
  status: ProviderQualification["verificationStatus"];
  date: string | null;
  hasDocument: boolean;
  onEdit: () => void;
  onDelete: () => void;
  icon: ComponentType<{ size?: number }>;
}) {
  return (
    <article className="rounded-[19px] border border-[#1C4435] bg-[#0A251D] p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173B2C] text-[#A6C9B1]">
          <Icon size={19} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="break-words text-[13px] font-semibold text-[#E8EFE9]">
            {title}
          </h3>
          <p className="mt-1 break-words text-[11px] text-[#9AB2A2]">
            {subtitle}
          </p>
          <div className="mt-3">
            <CredentialStatus status={status} />
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-[10px] text-[#819D8D]">
        {date && (
          <span className="inline-flex items-center gap-1">
            <CalendarDays size={12} />
            {new Date(date).toLocaleDateString()}
          </span>
        )}
        {hasDocument && (
          <span className="inline-flex items-center gap-1 text-[#A9C8B2]">
            <FileText size={12} />
            Document attached
          </span>
        )}
      </div>

      <div className="mt-4 flex justify-end gap-2 border-t border-white/[0.06] pt-3">
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#345544] bg-[#112D21] px-3 text-[10px] font-semibold text-[#C5D8CA]"
        >
          <Pencil size={12} />
          Edit
        </button>

        <button
          type="button"
          onClick={onDelete}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#633B38]/70 bg-[#2B1C1C] px-3 text-[10px] font-semibold text-[#D9AAA4]"
        >
          <Trash2 size={12} />
          Delete
        </button>
      </div>
    </article>
  );
}

function CredentialForm({
  kind,
  initialValues,
  hasExistingDocument,
  onClose,
  onSubmit,
  saving,
}: {
  kind: CredentialKind;
  initialValues: FormValues;
  hasExistingDocument: boolean;
  onClose: () => void;
  onSubmit: (values: FormValues, file: File | null) => Promise<void>;
  saving: boolean;
}) {
  const [values, setValues] = useState(initialValues);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!values.title.trim() || !values.institution.trim()) {
      setError("Please complete the required fields.");
      return;
    }

    if (file) {
      if (file.type !== "application/pdf") {
        setError("Only PDF documents are accepted.");
        return;
      }

      if (file.size > 20 * 1024 * 1024) {
        setError("The document must not exceed 20 MB.");
        return;
      }
    }

    if (
      values.dateIssued &&
      values.dateIssued > new Date().toISOString().slice(0, 10)
    ) {
      setError("The issue or award date cannot be in the future.");
      return;
    }

    if (
      kind === "certification" &&
      values.dateIssued &&
      values.expiryDate &&
      values.expiryDate < values.dateIssued
    ) {
      setError("Expiry date cannot be earlier than the issue date.");
      return;
    }

    try {
      await onSubmit(values, file);
    } catch {
      setError("Unable to save this credential. Please try again.");
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4">
      <section className="max-h-[90dvh] w-full max-w-[460px] overflow-y-auto rounded-t-[25px] border border-[#294E3C] bg-[#091F19] p-5 shadow-2xl sm:rounded-[25px]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#82AD95]">
              Professional credentials
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#EDF2EC]">
              {initialValues.title ? "Update" : "Add"}{" "}
              {kind === "qualification" ? "qualification" : "certification"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#345443] text-[#B5C9BA]"
          >
            <X size={17} />
          </button>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-4">
          <Field
            label={
              kind === "qualification"
                ? "Qualification title"
                : "Certification name"
            }
          >
            <input
              required
              maxLength={255}
              value={values.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="Enter title"
              className={inputClass}
            />
          </Field>

          <Field
            label={
              kind === "qualification" ? "Institution" : "Issuing organization"
            }
          >
            <input
              required
              maxLength={255}
              value={values.institution}
              onChange={(e) => update("institution", e.target.value)}
              placeholder="Enter institution or organization"
              className={inputClass}
            />
          </Field>

          {kind === "qualification" ? (
            <Field label="Field of study">
              <input
                maxLength={255}
                value={values.fieldOfStudy}
                onChange={(e) => update("fieldOfStudy", e.target.value)}
                placeholder="e.g. Electrical Engineering"
                className={inputClass}
              />
            </Field>
          ) : (
            <Field label="Certificate number">
              <input
                maxLength={150}
                value={values.certificateNumber}
                onChange={(e) => update("certificateNumber", e.target.value)}
                placeholder="Optional certificate number"
                className={inputClass}
              />
            </Field>
          )}

          <div
            className={kind === "certification" ? "grid grid-cols-2 gap-3" : ""}
          >
            <Field
              label={kind === "qualification" ? "Date awarded" : "Date issued"}
            >
              <input
                type="date"
                max={new Date().toISOString().slice(0, 10)}
                value={values.dateIssued}
                onChange={(e) => update("dateIssued", e.target.value)}
                className={inputClass}
              />
            </Field>

            {kind === "certification" && (
              <Field label="Expiry date">
                <input
                  type="date"
                  min={values.dateIssued || undefined}
                  value={values.expiryDate}
                  onChange={(e) => update("expiryDate", e.target.value)}
                  className={inputClass}
                />
              </Field>
            )}
          </div>

          <Field label="Supporting document (PDF, max 20 MB)">
            <label className="mt-2 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#41644E] bg-[#0B281E] p-4">
              <Upload size={19} className="text-[#A9CBB2]" />
              <span className="min-w-0 flex-1 truncate text-[11px] text-[#DCE9DE]">
                {file?.name ??
                  (hasExistingDocument
                    ? "Replace attached document"
                    : "Choose PDF document")}
              </span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="sr-only"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
            </label>
            {hasExistingDocument && !file && (
              <p className="mt-1 text-[10px] text-[#8FA99B]">
                An existing document will be retained if you do not upload
                another.
              </p>
            )}
          </Field>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-[#633B38] bg-[#2B1C1C] p-3 text-xs text-[#E3B0A9]"
            >
              {error}
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="h-11 flex-1 rounded-xl border border-[#345443] text-xs font-semibold text-[#C1D1C5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#426A50] bg-[#193A2A] text-xs font-semibold text-[#E0ECE1] disabled:opacity-60"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              {saving ? "Saving..." : "Save credential"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block min-w-0">
      <span className="text-[11px] font-semibold text-[#C7D6CB]">{label}</span>
      {children}
    </label>
  );
}

export default function ProviderQualifications({
  section,
}: {
  section: "qualification" | "certification";
}) {
  const qualificationsQuery = useProviderQualifications();
  const certificationsQuery = useProviderCertifications();

  const createQualification = useCreateQualification();
  const updateQualification = useUpdateQualification();
  const deleteQualification = useDeleteQualification();

  const createCertification = useCreateCertification();
  const updateCertification = useUpdateCertification();
  const deleteCertification = useDeleteCertification();

  const qualifications = qualificationsQuery.data ?? [];
  const certifications = certificationsQuery.data ?? [];

  const [kind, setKind] = useState<CredentialKind>("qualification");
  const [editingQualification, setEditingQualification] =
    useState<ProviderQualification | null>(null);
  const [editingCertification, setEditingCertification] =
    useState<ProviderCertification | null>(null);
  const [existingEvidenceId, setExistingEvidenceId] = useState<string | null>(
    null,
  );
  const [formOpen, setFormOpen] = useState(false);
  const [pageError, setPageError] = useState<string | null>(null);

  const saving =
    createQualification.isPending ||
    updateQualification.isPending ||
    createCertification.isPending ||
    updateCertification.isPending;

  function openNew(selectedKind: CredentialKind) {
    setKind(selectedKind);
    setEditingQualification(null);
    setEditingCertification(null);
    setExistingEvidenceId(null);
    setFormOpen(true);
  }

  function openQualificationEdit(item: ProviderQualification) {
    setKind("qualification");
    setEditingQualification(item);
    setEditingCertification(null);
    setExistingEvidenceId(item.evidenceMediaId);
    setFormOpen(true);
  }

  function openCertificationEdit(item: ProviderCertification) {
    setKind("certification");
    setEditingCertification(item);
    setEditingQualification(null);
    setExistingEvidenceId(item.evidenceMediaId);
    setFormOpen(true);
  }

  function closeForm() {
    if (saving) return;
    setFormOpen(false);
    setEditingQualification(null);
    setEditingCertification(null);
    setExistingEvidenceId(null);
  }

  async function saveCredential(values: FormValues, file: File | null) {
    let evidenceMediaId = existingEvidenceId;

    if (file) {
      const uploaded = await mediaService.uploadPrivateDocument(file);
      evidenceMediaId = uploaded.mediaId;
    }

    if (kind === "qualification") {
      const request: CreateProviderQualificationRequest = {
        title: values.title.trim(),
        institution: values.institution.trim(),
        fieldOfStudy: values.fieldOfStudy.trim() || null,
        dateAwarded: values.dateIssued || null,
        evidenceMediaId,
      };

      if (editingQualification) {
        await updateQualification.mutateAsync({
          qualificationId: editingQualification.id,
          request,
        });
      } else {
        await createQualification.mutateAsync(request);
      }
    } else {
      const request: CreateProviderCertificationRequest = {
        name: values.title.trim(),
        issuingOrganization: values.institution.trim(),
        certificateNumber: values.certificateNumber.trim() || null,
        dateIssued: values.dateIssued || null,
        expiryDate: values.expiryDate || null,
        evidenceMediaId,
      };

      if (editingCertification) {
        await updateCertification.mutateAsync({
          certificationId: editingCertification.id,
          request,
        });
      } else {
        await createCertification.mutateAsync(request);
      }
    }

    closeForm();
  }

  async function removeQualification(item: ProviderQualification) {
    if (!window.confirm(`Delete "${item.title}"?`)) return;

    setPageError(null);
    try {
      await deleteQualification.mutateAsync(item.id);
    } catch {
      setPageError("Unable to delete the qualification. Please try again.");
    }
  }

  async function removeCertification(item: ProviderCertification) {
    if (!window.confirm(`Delete "${item.name}"?`)) return;

    setPageError(null);
    try {
      await deleteCertification.mutateAsync(item.id);
    } catch {
      setPageError("Unable to delete the certification. Please try again.");
    }
  }

  const loading =
    qualificationsQuery.isLoading || certificationsQuery.isLoading;

  const loadError = qualificationsQuery.isError || certificationsQuery.isError;

  const formValues: FormValues = editingQualification
    ? {
        ...initialForm,
        title: editingQualification.title,
        institution: editingQualification.institution,
        fieldOfStudy: editingQualification.fieldOfStudy ?? "",
        dateIssued: editingQualification.dateAwarded ?? "",
      }
    : editingCertification
      ? {
          ...initialForm,
          title: editingCertification.name,
          institution: editingCertification.issuingOrganization,
          certificateNumber: editingCertification.certificateNumber ?? "",
          dateIssued: editingCertification.dateIssued ?? "",
          expiryDate: editingCertification.expiryDate ?? "",
        }
      : initialForm;

  return (
    <main className="w-full min-w-0 px-4 pb-10 pt-5 sm:px-5">
      <Link
        href="/providers/profile"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#A5BDAE]"
      >
        <ArrowLeft size={15} />
        Back to profile
      </Link>

      <header className="mb-6 mt-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#82AD95]">
          Professional credentials
        </p>
        <h1 className="mt-2 text-[27px] font-bold tracking-[-0.04em] text-[#F0F4EF]">
          My qualifications
        </h1>
        <p className="mt-2 text-[12px] leading-5 text-[#91A99B]">
          Manage your education, professional certifications and supporting
          documents.
        </p>
      </header>

      <section className="rounded-[20px] border border-[#28513E] bg-[#102E23] p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#A9CBB2]" />
          <div>
            <h2 className="text-[13px] font-semibold text-[#E6EEE7]">
              Credential verification
            </h2>
            <p className="mt-1 text-[11px] leading-5 text-[#A0B7A7]">
              Add your credentials and supporting documents. Provia reviews
              submissions and updates their verification status.
            </p>
          </div>
        </div>
      </section>

      {pageError && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-[#633B38] bg-[#2B1C1C] p-3 text-xs text-[#E3B0A9]"
        >
          {pageError}
        </p>
      )}

      {loading ? (
        <div className="mt-6 space-y-4">
          <div className="h-32 animate-pulse rounded-2xl bg-white/[0.04]" />
          <div className="h-32 animate-pulse rounded-2xl bg-white/[0.04]" />
        </div>
      ) : loadError ? (
        <div className="mt-5 rounded-2xl border border-[#633B38] bg-[#2B1C1C] p-4">
          <p className="text-xs text-[#E3B0A9]">
            Unable to load your credentials.
          </p>
          <button
            type="button"
            onClick={() => {
              void qualificationsQuery.refetch();
              void certificationsQuery.refetch();
            }}
            className="mt-3 text-xs font-semibold text-[#E5B4A9]"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <section className="mt-7 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <GraduationCap size={19} className="text-[#A8C9B2]" />
                <h2 className="text-[15px] font-semibold text-[#E8EFE9]">
                  Qualifications
                </h2>
                <span className="text-[10px] text-[#819D8D]">
                  ({qualifications.length})
                </span>
              </div>

              <button
                type="button"
                onClick={() => openNew("qualification")}
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#426A50] bg-[#193A2A] px-3 text-[11px] font-semibold text-[#D1E2D5]"
              >
                <Plus size={14} />
                Add
              </button>
            </div>

            {qualifications.length === 0 ? (
              <p className="rounded-xl border border-dashed border-[#315343] bg-[#081F19] p-5 text-center text-[11px] leading-5 text-[#8FA99A]">
                No qualifications added yet.
              </p>
            ) : (
              qualifications.map((item) => (
                <CredentialCard
                  key={item.id}
                  title={item.title}
                  subtitle={item.institution}
                  status={item.verificationStatus}
                  date={item.dateAwarded}
                  hasDocument={Boolean(item.evidenceMediaId)}
                  icon={GraduationCap}
                  onEdit={() => openQualificationEdit(item)}
                  onDelete={() => void removeQualification(item)}
                />
              ))
            )}
          </section>

          <section className="mt-8 space-y-3 border-t border-white/[0.06] pt-7">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Award size={19} className="text-[#A8C9B2]" />
                <h2 className="text-[15px] font-semibold text-[#E8EFE9]">
                  Certifications
                </h2>
                <span className="text-[10px] text-[#819D8D]">
                  ({certifications.length})
                </span>
              </div>

              <button
                type="button"
                onClick={() => openNew("certification")}
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#426A50] bg-[#193A2A] px-3 text-[11px] font-semibold text-[#D1E2D5]"
              >
                <Plus size={14} />
                Add
              </button>
            </div>

            {certifications.length === 0 ? (
              <p className="rounded-xl border border-dashed border-[#315343] bg-[#081F19] p-5 text-center text-[11px] leading-5 text-[#8FA99A]">
                No certifications added yet.
              </p>
            ) : (
              certifications.map((item) => (
                <CredentialCard
                  key={item.id}
                  title={item.name}
                  subtitle={item.issuingOrganization}
                  status={item.verificationStatus}
                  date={item.dateIssued}
                  hasDocument={Boolean(item.evidenceMediaId)}
                  icon={Award}
                  onEdit={() => openCertificationEdit(item)}
                  onDelete={() => void removeCertification(item)}
                />
              ))
            )}
          </section>
        </>
      )}

      {formOpen && (
        <CredentialForm
          kind={kind}
          initialValues={formValues}
          hasExistingDocument={Boolean(existingEvidenceId)}
          onClose={closeForm}
          onSubmit={saveCredential}
          saving={saving}
        />
      )}
    </main>
  );
}
