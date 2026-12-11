import { Suspense } from "react";

import { AuthShell } from "@/components/layout/auth-shell";
import { BrandLogo } from "@/features/auth/components/brand-logo";
import ResetPasswordContent from "@/features/auth/components/reset-password-content";

function ResetPasswordFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center text-sm text-[#A9BDB2]">
      <span className="mr-3 h-5 w-5 animate-spin rounded-full border-2 border-emerald-400/25 border-t-emerald-400" />
      Loading password reset...
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <AuthShell>
      <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col px-5 py-5 sm:px-8 sm:py-7 lg:px-12 lg:py-9">
        <header>
          <BrandLogo />
        </header>

        <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-center py-12">
          <div className="mb-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Account security
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-white">
              Create a new password
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#A9BDB2]">
              Choose a strong password to secure your Provia account.
            </p>
          </div>

          <section className="rounded-[26px] border border-emerald-400/15 bg-[#0D2520]/85 p-5 shadow-[0_20px_65px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:rounded-[30px] sm:p-8">
            <Suspense fallback={<ResetPasswordFallback />}>
              <ResetPasswordContent />
            </Suspense>
          </section>
        </main>

        <footer className="pt-8 text-center text-xs text-[#71877B]">
          © {new Date().getFullYear()} Provia. All rights reserved.
        </footer>
      </div>
    </AuthShell>
  );
}
