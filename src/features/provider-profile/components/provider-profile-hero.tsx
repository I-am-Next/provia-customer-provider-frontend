"use client";

import { MapPin, Mail, Phone, ShieldCheck, UserRound } from "lucide-react";

import { useCurrentUser } from "@/features/home/hooks/use-current-user";

export default function ProviderProfileHero() {
  const { data: user, isLoading, isError, refetch } = useCurrentUser();

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");

  const initials = fullName
    ? fullName
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "P";

  const location = [user?.city, user?.state, user?.country]
    .filter(Boolean)
    .join(", ");

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#101d2b] via-[#0d1724] to-[#10251f] p-6 sm:p-8">
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-[100px]" />

      <div className="relative">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
          Provider account
        </p>

        <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
          My Profile
        </h1>

        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
          Your account information used across Provia.
        </p>

        <div className="my-7 border-t border-white/10" />

        {isLoading ? (
          <div className="flex items-center gap-5">
            <div className="h-20 w-20 animate-pulse rounded-full bg-white/10" />
            <div className="flex-1 space-y-3">
              <div className="h-5 w-40 animate-pulse rounded bg-white/10" />
              <div className="h-4 w-56 animate-pulse rounded bg-white/10" />
            </div>
          </div>
        ) : isError || !user ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
            <p className="text-sm text-red-300">
              We couldn't load your account information.
            </p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="mt-3 text-sm font-semibold text-emerald-400"
            >
              Try again
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-2xl font-black text-emerald-300">
              {initials || <UserRound size={28} />}
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="break-words text-2xl font-bold text-white">
                {fullName || "Provider"}
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="flex min-w-0 items-center gap-3 text-sm text-slate-300">
                  <Mail size={17} className="shrink-0 text-emerald-400" />
                  <span className="break-all">
                    {user.email || "Email not provided"}
                  </span>
                </div>

                <div className="flex min-w-0 items-center gap-3 text-sm text-slate-300">
                  <Phone size={17} className="shrink-0 text-emerald-400" />
                  <span>{user.phone || "Phone not provided"}</span>
                </div>

                <div className="flex min-w-0 items-center gap-3 text-sm text-slate-300 sm:col-span-2">
                  <MapPin size={17} className="shrink-0 text-emerald-400" />
                  <span>{location || "Location not provided"}</span>
                </div>
              </div>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-300">
              <ShieldCheck size={15} className="text-emerald-400" />
              Provider workspace
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
