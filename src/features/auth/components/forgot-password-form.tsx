"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from "lucide-react";

import { authService } from "@/api/services/auth.service";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError(null);
    setIsSubmitting(true);

    try {
      await authService.requestPasswordReset(email.trim().toLowerCase());
      setSubmitted(true);
    } catch (requestError) {
      console.error("Password reset request failed.", requestError);

      if (axios.isAxiosError(requestError)) {
        const data = requestError.response?.data as
          | { message?: unknown; detail?: unknown }
          | undefined;

        setError(
          typeof data?.message === "string"
            ? data.message
            : typeof data?.detail === "string"
              ? data.detail
              : "We couldn't process your request. Please try again.",
        );
      } else {
        setError("We couldn't process your request. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">
          <CheckCircle2 size={30} className="text-emerald-400" />
        </div>

        <h2 className="text-xl font-semibold text-white">Check your inbox</h2>

        <p className="mt-3 text-sm leading-6 text-[#A9BDB2]">
          If an eligible account exists for{" "}
          <span className="font-medium text-white">{email}</span>, password
          reset instructions will be sent shortly.
        </p>

        <Link
          href="/login"
          className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00C96B] to-[#00A85A] text-sm font-semibold text-[#03140F] transition hover:brightness-110"
        >
          Return to sign in
          <ArrowRight size={17} />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="recovery-email"
          className="mb-2.5 block text-sm font-medium text-[#E2EEE7]"
        >
          Email address
        </label>

        <div className="relative">
          <Mail
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400/80"
          />

          <input
            id="recovery-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="h-[54px] w-full rounded-xl border border-emerald-400/15 bg-[#071C16] pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-[#71877B] focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-400/10"
          />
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
        disabled={isSubmitting || !email.trim()}
        className="flex h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#00C96B] to-[#00A85A] px-5 text-sm font-semibold text-[#03140F] shadow-[0_8px_28px_rgba(0,230,118,0.15)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending instructions..." : "Send reset instructions"}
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
