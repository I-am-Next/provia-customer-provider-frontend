"use client";

import Link from "next/link";
import { CheckCircle2, Mail, ShieldCheck } from "lucide-react";

import { BrandLogo } from "./brand-logo";

type RegistrationSuccessProps = {
  email: string;
  accountType: "customer" | "provider";
};

export function RegistrationSuccess({
  email,
  accountType,
}: RegistrationSuccessProps) {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/[0.10] blur-[110px]"
      />

      <div className="relative z-10 w-full max-w-[480px]">
        <header className="mb-9 flex justify-center">
          <BrandLogo />
        </header>

        <section className="rounded-[28px] border border-emerald-400/15 bg-[#0D2520]/90 p-6 text-center shadow-[0_24px_80px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-9">
          <div className="mb-7 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">
              <CheckCircle2 size={32} className="text-emerald-400" />
            </div>
          </div>

          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Registration successful
          </p>

          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-[30px]">
            One last step
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#A9BDB2]">
            Your Provia {accountType} account has been created. Verify your
            email address to activate your account and continue.
          </p>

          <div className="mt-7 rounded-2xl border border-emerald-400/15 bg-[#071C16] p-4">
            <div className="mb-2 flex items-center justify-center gap-2 text-emerald-300">
              <Mail size={18} />
              <span className="text-sm font-semibold">Verification email</span>
            </div>

            <p className="break-all text-sm font-medium text-white">{email}</p>

            <p className="mt-2 text-xs leading-5 text-[#91A99C]">
              Open the verification link sent to this address. If you cannot
              find it, check your spam folder.
            </p>
          </div>

          <Link
            href={`/verify-email?email=${encodeURIComponent(email)}`}
            className="mt-7 flex h-[52px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#00D995] to-[#087A55] text-sm font-semibold text-[#03140F] transition hover:brightness-110"
          >
            Continue to email verification
          </Link>

          <Link
            href="/login"
            className="mt-5 inline-flex items-center gap-2 text-sm text-[#91A99C] transition hover:text-emerald-300"
          >
            <ShieldCheck size={15} />
            Return to sign in
          </Link>
        </section>

        <p className="mt-6 text-center text-xs text-[#71877B]">
          © {new Date().getFullYear()} Provia. All rights reserved.
        </p>
      </div>
    </main>
  );
}
