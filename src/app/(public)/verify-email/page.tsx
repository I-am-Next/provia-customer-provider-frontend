import { Suspense } from "react";

import { EmailVerificationContent } from "@/features/auth/components/email-verification-content";

function VerificationPageFallback() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-5">
      <div className="flex items-center gap-3 text-sm text-[#A9BDB2]">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-400/25 border-t-emerald-400" />
        Loading verification...
      </div>
    </main>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<VerificationPageFallback />}>
      <EmailVerificationContent />
    </Suspense>
  );
}
