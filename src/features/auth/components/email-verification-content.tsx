"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MailCheck, ShieldCheck } from "lucide-react";

import { BrandLogo } from "./brand-logo";
import { VerificationStatus } from "./verification-status";
import { ResendVerificationForm } from "./resend-verification-form";

import { useEmailVerification } from "../hooks/use-email-verification";

export function EmailVerificationContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email") ?? "";

  const submittedToken = useRef<string | null>(null);

  const {
    verification,
    isResending,
    resendMessage,
    resendError,
    verifyEmail,
    resendVerification,
  } = useEmailVerification();

  useEffect(() => {
    if (!token || submittedToken.current === token) {
      return;
    }

    submittedToken.current = token;
    void verifyEmail(token);
  }, [token, verifyEmail]);

  const hasToken = Boolean(token);

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/[0.10] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-emerald-700/[0.12] blur-[110px]"
      />

      <div className="relative z-10 w-full max-w-[480px]">
        <header className="mb-9 flex items-center justify-center">
          <BrandLogo />
        </header>

        <section className="rounded-[28px] border border-emerald-400/15 bg-[#0D2520]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-9">
          <div className="mb-7 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">
              {hasToken ? (
                <ShieldCheck size={30} className="text-emerald-400" />
              ) : (
                <MailCheck size={30} className="text-emerald-400" />
              )}
            </div>
          </div>

          <div className="mb-7 text-center">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Account verification
            </p>

            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-[30px]">
              {hasToken ? "Verify your email" : "Check your inbox"}
            </h1>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#A9BDB2]">
              {hasToken
                ? "We're checking your verification link. This should only take a moment."
                : "Enter your email address below to request another verification link."}
            </p>

            {email && (
              <p className="mt-3 break-all text-sm font-medium text-emerald-300">
                {email}
              </p>
            )}
          </div>

          {hasToken && (
            <VerificationStatus
              status={verification.status}
              message={verification.message}
            />
          )}

          {(!hasToken || verification.status === "error") && (
            <div className="mt-7 border-t border-white/[0.07] pt-6">
              <ResendVerificationForm
                initialEmail={email}
                isSubmitting={isResending}
                successMessage={resendMessage}
                errorMessage={resendError}
                onSubmit={resendVerification}
              />
            </div>
          )}

          {verification.status === "success" && (
            <Link
              href="/login"
              className="mt-7 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D995] to-[#087A55] text-sm font-semibold text-[#03140F] transition hover:brightness-110"
            >
              Continue to sign in
            </Link>
          )}

          <div className="mt-7 flex justify-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm text-[#91A99C] transition hover:text-emerald-300"
            >
              <ArrowLeft size={15} />
              Back to sign in
            </Link>
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-[#71877B]">
          © {new Date().getFullYear()} Provia. Connecting skills with
          opportunity.
        </p>
      </div>
    </main>
  );
}
