import { Suspense } from "react";
import RegisterForm from "@/features/auth/components/register-form";

function RegisterFallback() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#03140F]">
      <div className="text-sm text-emerald-300">Loading registration...</div>
    </main>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<RegisterFallback />}>
      <RegisterForm />
    </Suspense>
  );
}
