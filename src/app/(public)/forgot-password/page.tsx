import Link from "next/link";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";

import { AuthShell } from "@/components/layout/auth-shell";
import { BrandLogo } from "@/features/auth/components/brand-logo";
import ForgotPasswordForm from "@/features/auth/components/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthShell>
      <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col px-5 py-5 sm:px-8 sm:py-7 lg:px-12 lg:py-9">
        <header className="flex items-center justify-between">
          <BrandLogo />

          <Link
            href="/login"
            className="flex items-center gap-2 text-sm text-[#A9BDB2] transition hover:text-emerald-400"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to sign in</span>
          </Link>
        </header>

        <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-center py-12">
          <div className="mb-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1.5">
              <Sparkles size={13} className="text-emerald-400" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                Account recovery
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-white">
              Forgot your password?
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#A9BDB2]">
              It happens. Enter the email address associated with your Provia
              account and we&apos;ll send you instructions to reset your
              password.
            </p>
          </div>

          <section className="rounded-[26px] border border-emerald-400/15 bg-[#0D2520]/85 p-5 shadow-[0_20px_65px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:rounded-[30px] sm:p-8">
            <ForgotPasswordForm />
          </section>

          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-[#91A99C]">
            <ShieldCheck size={15} className="text-emerald-400" />
            Your account information is protected.
          </div>
        </main>

        <footer className="pt-8 text-center text-xs text-[#71877B]">
          © {new Date().getFullYear()} Provia. All rights reserved.
        </footer>
      </div>
    </AuthShell>
  );
}
