"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BriefcaseBusiness, UserRound } from "lucide-react";

import { BrandLogo } from "./brand-logo";
import { AuthBackButton } from "./auth-back-button";
import { AccountTypeCard } from "./account-type-card";

type AccountRole = "USER" | "PROVIDER";

export function AccountTypeContent() {
  const router = useRouter();

  const [selectedRole, setSelectedRole] = useState<AccountRole>("USER");

  function continueRegistration() {
    router.push(`/register?role=${selectedRole}`);
  }

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#03140F]">
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-emerald-500/10 blur-[100px]" />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-[480px] flex-col px-6 pb-8 pt-8">
        <div className="flex items-center justify-between">
          <AuthBackButton fallback="/" />
          <BrandLogo compact={false} />
          <div className="w-10" />
        </div>

        <div className="mb-8 mt-12">
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-emerald-400">
            Join Provia
          </p>

          <h1 className="mt-3 text-[32px] font-bold leading-tight tracking-tight text-white">
            Choose your
            <br />
            account type
          </h1>

          <p className="mt-3 text-sm text-white/60">
            How would you like to use Provia?
          </p>
        </div>

        <div className="space-y-4">
          <AccountTypeCard
            title="I'm a Customer"
            description="I want to find and hire trusted professionals for my home, business or personal projects."
            image="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=85&w=800&auto=format&fit=crop"
            icon={UserRound}
            selected={selectedRole === "USER"}
            onClick={() => setSelectedRole("USER")}
          />

          <AccountTypeCard
            title="I'm a Provider"
            description="I offer professional services and want to find more customers and grow my business."
            image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=85&w=800&auto=format&fit=crop"
            icon={BriefcaseBusiness}
            selected={selectedRole === "PROVIDER"}
            onClick={() => setSelectedRole("PROVIDER")}
          />
        </div>

        <div className="mt-auto pt-8">
          <button
            type="button"
            onClick={continueRegistration}
            className="flex h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-green-600 font-bold text-[#03140F] shadow-[0_8px_30px_rgba(0,230,118,0.2)] transition hover:brightness-110 active:scale-[0.99]"
          >
            Continue
          </button>

          <p className="mt-5 text-center text-xs text-white/45">
            You can continue to your selected account setup.
          </p>
        </div>
      </div>
    </main>
  );
}
