import CustomerOnboardingForm from "@/features/customer-onboarding/components/customer-onboarding-form";

import RoleGuard from "@/shared/guards/role-guard";
import { ROLES } from "@/shared/constants/roles";

export default function CustomerOnboardingPage() {
  return (
    <RoleGuard allowedRoles={[ROLES.USER]}>
      <main className="relative min-h-screen overflow-hidden bg-[#03110E]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-emerald-500/[0.10] blur-[110px]" />

          <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-emerald-600/[0.08] blur-[110px]" />
        </div>

        <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-6 py-10">
          <header className="mb-10 flex items-center justify-center">
            <span className="text-xl font-black tracking-tight text-[#F4FBF7]">
              PROVIA<span className="text-[#00D995]">.</span>
            </span>
          </header>

          <CustomerOnboardingForm />
        </section>
      </main>
    </RoleGuard>
  );
}
