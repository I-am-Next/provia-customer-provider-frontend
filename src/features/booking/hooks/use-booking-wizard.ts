"use client";

import { useCallback, useState } from "react";

import type { BookingAddressValues } from "../components/booking-address-step";
import { bookingFormSchema } from "../schemas/booking.schema";

export type BookingWizardValues = {
  description: string;
  notes: string;
  scheduledStart: string;
  scheduledEnd: string;
  address: BookingAddressValues;
};

const INITIAL_VALUES: BookingWizardValues = {
  description: "",
  notes: "",
  scheduledStart: "",
  scheduledEnd: "",
  address: {
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "Nigeria",
  },
};

export function useBookingWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [values, setValues] = useState<BookingWizardValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = useCallback(
    <K extends keyof BookingWizardValues>(
      field: K,
      value: BookingWizardValues[K],
    ) => {
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    },
    [],
  );

  const updateAddress = useCallback(
    (field: keyof BookingAddressValues, value: string) => {
      setValues((current) => ({
        ...current,
        address: { ...current.address, [field]: value },
      }));

      setErrors((current) => {
        const next = { ...current };
        delete next[`address.${field}`];
        return next;
      });
    },
    [],
  );

  const validateCurrentStep = useCallback(() => {
    const nextErrors: Record<string, string> = {};

    if (currentStep === 1) {
      const descriptionResult = bookingFormSchema.shape.description.safeParse(
        values.description,
      );

      if (!descriptionResult.success) {
        nextErrors.description =
          descriptionResult.error.issues[0]?.message ??
          "Enter a job description.";
      }

      if (values.notes.length > 1000) {
        nextErrors.notes = "Notes cannot exceed 1000 characters.";
      }
    }

    if (currentStep === 2) {
      const start = new Date(values.scheduledStart);
      const end = new Date(values.scheduledEnd);

      if (!values.scheduledStart || Number.isNaN(start.getTime())) {
        nextErrors.scheduledStart = "Select a valid start date and time.";
      } else if (start.getTime() <= Date.now()) {
        nextErrors.scheduledStart = "The start time must be in the future.";
      }

      if (!values.scheduledEnd || Number.isNaN(end.getTime())) {
        nextErrors.scheduledEnd = "Select a valid end date and time.";
      } else if (
        values.scheduledStart &&
        !Number.isNaN(start.getTime()) &&
        end.getTime() <= start.getTime()
      ) {
        nextErrors.scheduledEnd = "The end time must be after the start time.";
      }
    }

    if (currentStep === 3) {
      const required: (keyof BookingAddressValues)[] = [
        "addressLine1",
        "city",
        "country",
      ];

      for (const field of required) {
        if (!values.address[field].trim()) {
          nextErrors[`address.${field}`] = "This field is required.";
        }
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }, [currentStep, values]);

  const next = useCallback(() => {
    if (!validateCurrentStep()) return false;

    setCurrentStep((step) => Math.min(step + 1, 4));
    return true;
  }, [validateCurrentStep]);

  const back = useCallback(() => {
    setCurrentStep((step) => Math.max(step - 1, 1));
    setErrors({});
  }, []);

  const goToReview = useCallback(() => {
    setCurrentStep(4);
  }, []);

  const reset = useCallback(() => {
    setCurrentStep(1);
    setValues(INITIAL_VALUES);
    setErrors({});
  }, []);

  return {
    currentStep,
    values,
    errors,
    updateField,
    updateAddress,
    next,
    back,
    goToReview,
    reset,
    setErrors,
  };
}
