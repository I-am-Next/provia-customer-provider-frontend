import Link from "next/link";
import { ArrowRight, CreditCard, ShieldCheck, Zap } from "lucide-react";

import { BrandLogo } from "./brand-logo";

const benefits = [
  {
    icon: ShieldCheck,
    label: "Verified professionals",
  },
  {
    icon: Zap,
    label: "Safe and secure booking",
  },
  {
    icon: CreditCard,
    label: "Transparent payments",
  },
];

export function WelcomeContent() {
  return (
    <section className="relative min-h-[100svh] min-h-dvh w-full overflow-hidden bg-[#03140F]">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=85&w=1400&auto=format&fit=crop')",
        }}
      />

      {/* Background overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#03140F]/55 via-[#03140F]/75 to-[#03140F]"
      />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-[100px]"
      />

      {/* Page layout */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] min-h-dvh w-full max-w-[480px] flex-col px-6 pt-[calc(env(safe-area-inset-top)+1.25rem)] pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
        {/* Header */}
        <header className="shrink-0">
          <BrandLogo />
        </header>

        {/* Main content */}
        <main className="flex flex-1 flex-col justify-center gap-7 py-8">
          {/* Hero */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-950/50 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                Your trusted service marketplace
              </span>
            </div>

            <h1 className="max-w-[390px] text-[clamp(2rem,8.5vw,2.5rem)] font-bold leading-[1.12] tracking-[-1.5px] text-white">
              Hire trusted professionals or{" "}
              <span className="text-emerald-400">
                grow your service business.
              </span>
            </h1>

            <p className="mt-4 max-w-[340px] text-sm leading-6 text-white/75 sm:mt-5 sm:text-[15px] sm:leading-7">
              Connect with skilled professionals for your home, office or
              business needs.
            </p>
          </div>

          {/* Benefits */}
          <div className="space-y-3">
            {benefits.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-950/65 text-emerald-300 sm:h-11 sm:w-11">
                  <Icon size={21} />
                </div>

                <span className="text-[13px] font-medium text-white/90 sm:text-sm">
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="space-y-5">
            <Link
              href="/register"
              className="flex h-[54px] w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-emerald-400 via-emerald-500 to-green-600 text-[15px] font-bold text-[#03140F] shadow-[0_8px_30px_rgba(0,230,118,0.22)] transition hover:brightness-110 active:scale-[0.99]"
            >
              Get started
              <ArrowRight size={19} />
            </Link>

            <p className="text-center text-sm text-white/70">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-emerald-400 transition hover:text-emerald-300"
              >
                Sign in
              </Link>
            </p>
          </div>
        </main>
      </div>
    </section>
  );
}
