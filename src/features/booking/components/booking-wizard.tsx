"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";

import type { ProviderService } from "@/api/types/provider-service";
import { useCreateBooking } from "../hooks/use-create-booking";
import { useBookingPhotoManager } from "../hooks/use-booking-photo-manager";
import { useBookingWizard } from "../hooks/use-booking-wizard";
import { getBookingErrorMessage } from "../utils/booking-error";
import { toLocalDateTimeString } from "../utils/booking-date";

import BookingStepper from "./booking-stepper";
import BookingProviderSummary from "./booking-provider-summary";
import BookingJobDetailsStep from "./booking-job-details-step";
import BookingPhotoUpload from "./booking-photo-upload";
import BookingScheduleStep from "./booking-schedule-step";
import BookingAddressStep from "./booking-address-step";
import BookingReviewStep from "./booking-review-step";
import BookingNavigation from "./booking-navigation";
import BookingErrorMessage from "./booking-error-message";

type Props = {
  providerProfileId: string;
  providerName: string;
  providerCategory?: string | null;
  providerVerified?: boolean;
  service: ProviderService;
};

export default function BookingWizard({
  providerName,
  providerCategory,
  providerVerified,
  service,
}: Props) {
  const router = useRouter();
  const wizard = useBookingWizard();
  const photoManager = useBookingPhotoManager();
  const createBooking = useCreateBooking();

  const [submissionError, setSubmissionError] = useState("");

  const minimumDateTime = useMemo(
    () => toLocalDateTimeString(new Date(Date.now() + 60_000)),
    [],
  );

  async function submitBooking() {
    setSubmissionError("");

    if (photoManager.isUploading) {
      setSubmissionError("Please wait for your photos to finish uploading.");
      return;
    }

    if (photoManager.hasFailedUploads) {
      setSubmissionError(
        "One or more photos failed to upload. Retry or remove them before continuing.",
      );
      return;
    }

    try {
      const booking = await createBooking.mutateAsync({
        providerServiceId: service.id,
        address: {
          addressLine1: wizard.values.address.addressLine1.trim(),
          addressLine2: wizard.values.address.addressLine2.trim() || undefined,
          city: wizard.values.address.city.trim(),
          state: wizard.values.address.state.trim() || undefined,
          postalCode: wizard.values.address.postalCode.trim() || undefined,
          country: wizard.values.address.country.trim(),
        },
        description: wizard.values.description.trim(),
        notes: wizard.values.notes.trim() || undefined,
        scheduledStart: wizard.values.scheduledStart,
        scheduledEnd: wizard.values.scheduledEnd,
        mediaAttachmentIds: photoManager.mediaAttachmentIds,
      });

      photoManager.clear();
      router.push(`/booking/${booking.id}`);
    } catch (error) {
      setSubmissionError(getBookingErrorMessage(error));
    }
  }

  function handleContinue() {
    setSubmissionError("");

    if (wizard.currentStep === 1 && photoManager.isUploading) {
      setSubmissionError("Please wait for your photos to finish uploading.");
      return;
    }

    if (wizard.currentStep === 1 && photoManager.hasFailedUploads) {
      setSubmissionError("Please retry or remove failed photo uploads.");
      return;
    }

    wizard.next();
  }

  const currentStepLabel = ["Job details", "Schedule", "Location", "Review"][
    wizard.currentStep - 1
  ];

  return (
    <div className="min-h-dvh w-full bg-[#03140F] pb-24 text-white sm:pb-28">
      <div className="mx-auto w-full max-w-[920px] px-4 pb-8 pt-5 sm:px-6 sm:pt-8 lg:pt-10">
        {/* Page heading */}
        <header className="mb-6 flex items-center gap-3 sm:mb-7">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Return to previous page"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#176044] text-[#B5D6C3] transition hover:border-[#20D99B] hover:text-[#20D99B]"
          >
            <ArrowLeft size={18} />
          </button>

          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#20D99B]">
              Provia booking
            </p>

            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#F1F8F3] sm:text-3xl">
              Book a professional
            </h1>

            <p className="mt-1 text-xs text-[#91AA9B] sm:text-sm">
              Tell us what you need and when you need it.
            </p>
          </div>
        </header>

        {/* Compact provider and service summary */}
        <BookingProviderSummary
          providerName={providerName}
          providerCategory={providerCategory}
          verified={providerVerified}
          serviceName={service.serviceName}
          serviceDescription={service.serviceDescription}
          servicePrice={service.price}
        />

        {/* Progress */}
        <div className="mt-5 sm:mt-6">
          <BookingStepper currentStep={wizard.currentStep} />
        </div>

        {/* Active form step */}
        <div className="mt-5 sm:mt-6">
          {submissionError && (
            <div className="mb-4">
              <BookingErrorMessage
                message={submissionError}
                onDismiss={() => setSubmissionError("")}
              />
            </div>
          )}

          {wizard.currentStep === 1 && (
            <div className="space-y-4">
              <BookingJobDetailsStep
                description={wizard.values.description}
                notes={wizard.values.notes}
                onDescriptionChange={(value) =>
                  wizard.updateField("description", value)
                }
                onNotesChange={(value) => wizard.updateField("notes", value)}
                errors={{
                  description: wizard.errors.description,
                  notes: wizard.errors.notes,
                }}
              />

              <BookingPhotoUpload
                photos={photoManager.photos}
                onSelectFiles={photoManager.addFiles}
                onRemove={photoManager.remove}
                disabled={photoManager.isUploading}
                selectionError={photoManager.selectionError}
              />

              {photoManager.photos
                .filter((photo) => photo.status === "failed")
                .map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => photoManager.retry(photo.id)}
                    className="rounded-lg border border-[#20D99B]/40 px-3 py-2 text-xs font-semibold text-[#8EF2C5] hover:bg-[#20D99B]/[0.05]"
                  >
                    Retry upload: {photo.name}
                  </button>
                ))}
            </div>
          )}

          {wizard.currentStep === 2 && (
            <BookingScheduleStep
              scheduledStart={wizard.values.scheduledStart}
              scheduledEnd={wizard.values.scheduledEnd}
              onStartChange={(value) =>
                wizard.updateField("scheduledStart", value)
              }
              onEndChange={(value) => wizard.updateField("scheduledEnd", value)}
              minimumDateTime={minimumDateTime}
              errors={{
                scheduledStart: wizard.errors.scheduledStart,
                scheduledEnd: wizard.errors.scheduledEnd,
              }}
            />
          )}

          {wizard.currentStep === 3 && (
            <BookingAddressStep
              address={wizard.values.address}
              onChange={wizard.updateAddress}
              errors={{
                addressLine1: wizard.errors["address.addressLine1"],
                city: wizard.errors["address.city"],
                country: wizard.errors["address.country"],
              }}
            />
          )}

          {wizard.currentStep === 4 && (
            <BookingReviewStep
              providerName={providerName}
              serviceName={service.serviceName}
              description={wizard.values.description}
              notes={wizard.values.notes}
              scheduledStart={wizard.values.scheduledStart}
              scheduledEnd={wizard.values.scheduledEnd}
              address={wizard.values.address}
              photos={photoManager.photos}
            />
          )}
        </div>

        {/* Small contextual footer */}
        <p className="mt-5 text-center text-[10px] leading-5 text-[#78998A]">
          Step {wizard.currentStep} of 4 · {currentStepLabel}
        </p>
      </div>

      <BookingNavigation
        currentStep={wizard.currentStep}
        totalSteps={4}
        onBack={wizard.back}
        onContinue={handleContinue}
        onSubmit={submitBooking}
        isSubmitting={createBooking.isPending}
        canContinue={
          wizard.currentStep !== 1 ||
          (!photoManager.isUploading && !photoManager.hasFailedUploads)
        }
      />
    </div>
  );
}
