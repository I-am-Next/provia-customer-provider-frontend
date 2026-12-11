"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";

import { authService } from "@/api/services/auth.service";

type ResetPasswordFormProps = {
  token: string;
};

export default function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const passwordValid =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /\d/.test(password);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!token) {
      setError("This password reset link is invalid or incomplete.");
      return;
    }

    if (!passwordValid) {
      setError(
        "Your password must contain at least 8 characters, an uppercase letter, a lowercase letter and a number.",
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      await authService.completePasswordReset(token, password);
      setCompleted(true);
    } catch (resetError) {
      console.error("Password reset completion failed.", resetError);

      if (axios.isAxiosError(resetError)) {
        const data = resetError.response?.data as
          | { message?: unknown; detail?: unknown }
          | undefined;

        setError(
          typeof data?.message === "string"
            ? data.message
            : typeof data?.detail === "string"
              ? data.detail
              : "This reset link is invalid or has expired. Request a new one.",
        );
      } else {
        setError(
          "We couldn't reset your password. Please request a new reset link.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  if (completed) {
    return (
      <div className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">
          <CheckCircle2 size={30} className="text-emerald-400" />
        </div>

        <h2 className="text-xl font-semibold text-white">Password updated</h2>

        <p className="mt-3 text-sm leading-6 text-[#A9BDB2]">
          Your password has been reset successfully. You can now sign in with
          your new password.
        </p>

        <Link
          href="/login"
          className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00C96B] to-[#00A85A] text-sm font-semibold text-[#03140F] transition hover:brightness-110"
        >
          Sign in to Provia
          <ArrowRight size={17} />
        </Link>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="text-center">
        <p className="text-sm leading-6 text-red-300">
          This password reset link is invalid or incomplete.
        </p>

        <Link
          href="/forgot-password"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
        >
          Request a new reset link
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  const inputClassName =
    "h-[54px] w-full rounded-xl border border-emerald-400/15 bg-[#071C16] pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-[#71877B] focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-400/10";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="new-password"
          className="mb-2.5 block text-sm font-medium text-[#E2EEE7]"
        >
          New password
        </label>

        <div className="relative">
          <LockKeyhole
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400/80"
          />

          <input
            id="new-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your new password"
            className={inputClassName}
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#82998C] hover:text-emerald-400"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-emerald-400/10 bg-[#071C16]/70 p-4">
        <p className="mb-3 text-xs font-semibold text-white">
          Your password must contain:
        </p>

        <ul className="space-y-2 text-xs text-[#A9BDB2]">
          <li className={password.length >= 8 ? "text-emerald-400" : ""}>
            {password.length >= 8 ? "✓" : "○"} At least 8 characters
          </li>
          <li className={/[A-Z]/.test(password) ? "text-emerald-400" : ""}>
            {/[A-Z]/.test(password) ? "✓" : "○"} One uppercase letter
          </li>
          <li className={/[a-z]/.test(password) ? "text-emerald-400" : ""}>
            {/[a-z]/.test(password) ? "✓" : "○"} One lowercase letter
          </li>
          <li className={/\d/.test(password) ? "text-emerald-400" : ""}>
            {/\d/.test(password) ? "✓" : "○"} One number
          </li>
        </ul>
      </div>

      <div>
        <label
          htmlFor="confirm-password"
          className="mb-2.5 block text-sm font-medium text-[#E2EEE7]"
        >
          Confirm new password
        </label>

        <div className="relative">
          <LockKeyhole
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400/80"
          />

          <input
            id="confirm-password"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Confirm your new password"
            className={inputClassName}
          />

          <button
            type="button"
            onClick={() => setShowConfirmPassword((current) => !current)}
            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#82998C] hover:text-emerald-400"
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/20 bg-red-500/[0.08] px-4 py-3 text-sm text-red-300"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#00C96B] to-[#00A85A] px-5 text-sm font-semibold text-[#03140F] shadow-[0_8px_28px_rgba(0,230,118,0.15)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Updating password..." : "Reset password"}
        {!isSubmitting && <ArrowRight size={18} />}
      </button>

      <Link
        href="/login"
        className="flex items-center justify-center gap-2 text-sm text-[#91A99C] transition hover:text-emerald-400"
      >
        <ArrowLeft size={16} />
        Back to sign in
      </Link>
    </form>
  );
}
