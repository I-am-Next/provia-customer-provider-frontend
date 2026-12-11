"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, LoaderCircle, Mail } from "lucide-react";

import {
  resendVerificationSchema,
  type ResendVerificationFormValues,
} from "../schemas/resend-verification-schema";

import type { VerificationActionResult } from "@/api/types/verification.types";

type ResendVerificationFormProps = {
  initialEmail?: string;
  isSubmitting: boolean;
  successMessage: string | null;
  errorMessage: string | null;
  onSubmit: (email: string) => Promise<VerificationActionResult>;
};

export function ResendVerificationForm({
  initialEmail = "",
  isSubmitting,
  successMessage,
  errorMessage,
  onSubmit,
}: ResendVerificationFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ResendVerificationFormValues>({
    resolver: zodResolver(resendVerificationSchema),
    mode: "onTouched",
    defaultValues: {
      email: initialEmail,
    },
  });

  useEffect(() => {
    if (initialEmail) {
      reset({ email: initialEmail });
    }
  }, [initialEmail, reset]);

  async function submit(data: ResendVerificationFormValues) {
    await onSubmit(data.email);
  }

  return (
    <div>
      <div className="mb-5">
        <h2 className="text-base font-semibold text-white">
          Didn&apos;t receive an email?
        </h2>
        <p className="mt-1.5 text-xs leading-5 text-[#91A99C]">
          Check your spam folder or request another verification email.
        </p>
      </div>

      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <div>
          <div className="relative">
            <Mail
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400/80"
            />
            <input
              {...register("email")}
              type="email"
              autoComplete="email"
              placeholder="Email address"
              aria-label="Email address"
              aria-invalid={!!errors.email}
              className="h-[52px] w-full rounded-xl border border-emerald-400/15 bg-[#071C16] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-[#71877B] focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-400/10"
            />
          </div>

          {errors.email && (
            <p className="mt-2 text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>

        {successMessage && (
          <div
            role="status"
            className="flex items-start gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-3 text-xs leading-5 text-emerald-300"
          >
            <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
            <p>{successMessage}</p>
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-400/20 bg-red-500/[0.08] p-3 text-xs leading-5 text-red-300"
          >
            <AlertCircle size={17} className="mt-0.5 shrink-0" />
            <p>{errorMessage}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/[0.08] text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400/[0.14] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle size={17} className="animate-spin" />
              Sending request...
            </>
          ) : (
            "Resend verification email"
          )}
        </button>
      </form>
    </div>
  );
}
