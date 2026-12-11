import {
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Users,
  CheckCircle2,
} from "lucide-react";

import { AuthShell } from "@/components/layout/auth-shell";
import { BrandLogo } from "@/features/auth/components/brand-logo";
import { AuthBackButton } from "@/features/auth/components/auth-back-button";
import LoginForm from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <AuthShell>
      <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col px-5 py-5 sm:px-8 sm:py-7 lg:px-12 lg:py-9">
        {/* Shared header */}
        <header className="flex items-center justify-between">
          <BrandLogo />

          <div className="hidden items-center gap-2 text-sm text-[#B8C9C0] sm:flex">
            <ShieldCheck size={17} className="text-emerald-400" />
            Secure account access
          </div>

          <div className="sm:hidden">
            <AuthBackButton fallback="/" />
          </div>
        </header>

        {/* Desktop layout */}
        <div className="hidden flex-1 items-center gap-16 py-12 xl:grid xl:grid-cols-[1.05fr_0.95fr] 2xl:gap-24">
          <section className="relative flex min-h-[590px] flex-col justify-center overflow-hidden rounded-[36px] border border-emerald-400/10 bg-[#092219]/70 p-10 2xl:p-14">
            <div
              aria-hidden="true"
              className="absolute -right-28 -top-28 h-96 w-96 rounded-full border border-emerald-400/10"
            />
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-12 h-64 w-64 rounded-full border border-emerald-400/10"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-emerald-500/[0.08] blur-3xl"
            />

            <div className="relative z-10 max-w-xl">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-4 py-2 text-xs font-medium text-emerald-300">
                <Sparkles size={14} />A better way to get things done
              </div>

              <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight text-white 2xl:text-6xl">
                The right people.
                <span className="mt-2 block text-emerald-400">
                  The right solutions.
                </span>
              </h1>

              <p className="mt-7 max-w-md text-base leading-8 text-[#B8C9C0]">
                Find trusted professionals, manage your services and build
                lasting connections — all in one place.
              </p>

              <div className="mt-14 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">
                    <Users size={19} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      A connected community
                    </p>
                    <p className="mt-1 text-xs text-[#91A99C]">
                      Customers and skilled professionals together.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">
                    <ShieldCheck size={19} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Built around trust
                    </p>
                    <p className="mt-1 text-xs text-[#91A99C]">
                      A more organised way to access professional services.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-auto flex items-center justify-between border-t border-white/[0.07] pt-7">
              <p className="text-xs text-[#91A99C]">
                Connecting skills with opportunity.
              </p>
              <ArrowUpRight size={18} className="text-emerald-400" />
            </div>
          </section>

          <section className="mx-auto w-full max-w-[480px]">
            <div className="mb-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                Welcome to Provia
              </p>

              <h2 className="text-3xl font-semibold tracking-tight text-white 2xl:text-4xl">
                Sign in to your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#A9BDB2]">
                Enter your details to continue to your Provia account.
              </p>
            </div>

            <div className="rounded-[28px] border border-emerald-400/15 bg-[#0D2520]/85 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl 2xl:p-9">
              <LoginForm />
            </div>

            <div className="mt-7 flex items-center justify-center gap-2 text-xs text-[#91A99C]">
              <ShieldCheck size={15} className="text-emerald-400" />
              Your account information is protected.
            </div>
          </section>
        </div>

        {/* Mobile and tablet layout: maximum 512px */}
        <main className="mx-auto flex w-full max-w-[512px] flex-1 flex-col py-9 sm:py-12 xl:hidden">
          <section className="mb-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1.5">
              <Sparkles size={13} className="text-emerald-400" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                Welcome to Provia
              </span>
            </div>

            <h1 className="text-[30px] font-semibold leading-[1.2] tracking-tight text-white sm:text-4xl">
              Sign in to your account
            </h1>

            <p className="mt-3 max-w-md text-sm leading-6 text-[#A9BDB2] sm:text-base">
              Your services, your connections and your opportunities — all in
              one place.
            </p>
          </section>

          <section className="rounded-[26px] border border-emerald-400/15 bg-[#0D2520]/85 p-5 shadow-[0_20px_65px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:rounded-[30px] sm:p-8">
            <LoginForm />
          </section>

          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-[#91A99C]">
            <ShieldCheck size={15} className="shrink-0 text-emerald-400" />
            <span>Secure sign-in. Your information stays protected.</span>
          </div>

          <div className="mt-auto pt-12 text-center text-xs text-[#71877B]">
            © {new Date().getFullYear()} Provia. All rights reserved.
          </div>
        </main>

        {/* Desktop footer */}
        <footer className="hidden items-center justify-between border-t border-white/[0.07] py-5 text-xs text-[#82988C] xl:flex">
          <p>© {new Date().getFullYear()} Provia. All rights reserved.</p>
          <p>Connecting people with trusted professionals.</p>
        </footer>
      </div>
    </AuthShell>
  );
}
