"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CalendarDays,
  ChevronRight,
  CircleHelp,
  Clock3,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { useCurrentUser } from "@/features/home/hooks/use-current-user";
import { useAuthStore } from "@/store/auth/auth.store";
import LogoutButton from "@/components/auth/logout-button";

function getInitials(firstName: string | null, lastName: string | null) {
  const initials = [firstName, lastName]
    .filter((value): value is string => Boolean(value?.trim()))
    .map((value) => value.trim()[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return initials || "P";
}

function ProfileDetail({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3.5 py-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#087D5A]/50 bg-[#06251C] text-[#20E6A2]">
        <Icon size={18} strokeWidth={1.7} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#78998A]">
          {label}
        </p>
        <p className="mt-1.5 break-words text-[13px] font-medium text-[#E6F2EB]">
          {value}
        </p>
      </div>
    </div>
  );
}

function AccountRow({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3.5 py-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] text-[#9DBBAA]">
        <Icon size={17} strokeWidth={1.7} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-semibold text-[#E3EEE6]">{title}</p>
        <p className="mt-1 text-[11px] leading-5 text-[#819D8D]">
          {description}
        </p>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-[0.19em] text-[#20D99B]">
        {eyebrow}
      </p>
      <h2 className="mt-1.5 text-[16px] font-semibold tracking-tight text-[#EDF5EF]">
        {title}
      </h2>
    </div>
  );
}

function ProfileLoading() {
  return (
    <div className="animate-pulse space-y-5">
      <div className="h-48 rounded-[26px] border border-[#174735] bg-[#08251C]" />
      <div className="grid gap-5 xl:grid-cols-2">
        <div className="h-72 rounded-[24px] border border-[#174735] bg-[#062019]" />
        <div className="h-72 rounded-[24px] border border-[#174735] bg-[#062019]" />
      </div>
    </div>
  );
}

export default function CustomerProfile() {
  const { data: profile, isLoading, isError, refetch } = useCurrentUser();

  const authUser = useAuthStore((state) => state.user);
  const hasProviderAccess = authUser?.roles.includes("PROVIDER") ?? false;

  const firstName = profile?.firstName ?? authUser?.firstName ?? null;
  const lastName = profile?.lastName ?? authUser?.lastName ?? null;

  const fullName = [firstName, lastName].filter(Boolean).join(" ").trim();

  const email = profile?.email ?? authUser?.email ?? "Not provided";
  const phone = profile?.phone ?? authUser?.phone ?? "Not added yet";

  const location = [
    profile?.area,
    profile?.city,
    profile?.state,
    profile?.country,
  ]
    .filter((value): value is string => Boolean(value?.trim()))
    .join(", ");

  const joinedDate = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString(undefined, {
        month: "long",
        year: "numeric",
      })
    : null;

  const initials = getInitials(firstName, lastName);

  return (
    <main className="relative mx-auto w-full max-w-[1680px] px-4 pb-8 pt-6 font-[var(--font-outfit)] sm:px-6 lg:px-10 lg:pb-12 lg:pt-10 2xl:px-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-0 -z-10 h-80 w-80 rounded-full bg-[#00D995]/[0.07] blur-[130px]"
      />

      {/* Page heading */}
      <header className="mb-7 flex items-end justify-between gap-4 lg:mb-9">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#20D99B]">
            Customer workspace
          </p>

          <h1 className="mt-2 text-[30px] font-bold leading-tight tracking-[-0.045em] text-[#F1F7F2] sm:text-[34px] lg:text-[42px]">
            My Profile
          </h1>

          <p className="mt-2 max-w-xl text-[12px] leading-5 text-[#91AA9B] sm:text-[13px]">
            Your personal information and account overview.
          </p>
        </div>

        <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#087D5A]/60 bg-[#06251C] text-[#20E6A2] sm:flex">
          <UserRound size={21} strokeWidth={1.7} />
        </div>
      </header>

      {isError ? (
        <section className="rounded-[24px] border border-[#6B3934] bg-[#211714] p-5 sm:p-7">
          <h2 className="text-base font-semibold text-[#F1E8E5]">
            We couldn't load your profile
          </h2>

          <p className="mt-2 text-[12px] leading-6 text-[#BDA49D]">
            Your account has not been changed. Please try loading your profile
            again.
          </p>

          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-5 rounded-xl border border-[#A15B4D]/70 px-5 py-2.5 text-[12px] font-semibold text-[#F0C9BD] transition hover:border-[#D47B68] hover:bg-white/[0.03]"
          >
            Try again
          </button>
        </section>
      ) : isLoading ? (
        <ProfileLoading />
      ) : (
        <>
          {/* Identity card */}
          <section className="relative overflow-hidden rounded-[26px] border border-[#087D5A]/65 bg-[linear-gradient(115deg,#092C21_0%,#06231B_55%,#041A14_100%)] p-5 shadow-[0_18px_55px_rgba(0,0,0,0.17)] sm:p-7 lg:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#00D995]/[0.10] blur-[100px]"
            />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border border-[#20D99B]/50 bg-[#0B3A2B] text-[22px] font-bold tracking-tight text-[#E9FFF3] shadow-[0_0_30px_rgba(0,217,149,0.08)] sm:h-[84px] sm:w-[84px] sm:text-[25px]">
                  {initials}
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.19em] text-[#20D99B]">
                    Your Provia account
                  </p>

                  <h2 className="mt-2 break-words text-[21px] font-bold leading-tight tracking-tight text-[#F2FAF4] sm:text-[26px]">
                    {fullName || "Welcome to Provia"}
                  </h2>

                  <p className="mt-1.5 break-all text-[12px] text-[#A5C4B2]">
                    {email}
                  </p>

                  {location && (
                    <p className="mt-2 flex min-w-0 items-center gap-1.5 text-[11px] text-[#8EAD9B]">
                      <MapPin size={13} className="shrink-0 text-[#20D99B]" />
                      <span className="truncate">{location}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#20D99B]/35 bg-[#073B2B]/60 px-3 py-2 text-[10px] font-semibold text-[#8EF2C5]">
                  <BadgeCheck size={14} />
                  Customer account
                </span>

                {joinedDate && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.09] px-3 py-2 text-[10px] text-[#A7C1B1]">
                    <CalendarDays size={13} />
                    Since {joinedDate}
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* Main content */}
          <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)]">
            <div className="min-w-0 space-y-5">
              {/* Personal information */}
              <section className="rounded-[24px] border border-[#174735] bg-[#061E17]/90 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <SectionHeading
                    eyebrow="Personal information"
                    title="Account details"
                  />

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#087D5A]/45 bg-[#06251C] text-[#20D99B]">
                    <UserRound size={18} />
                  </span>
                </div>

                <div className="mt-3 divide-y divide-white/[0.06] sm:grid sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
                  <ProfileDetail
                    icon={UserRound}
                    label="Full name"
                    value={fullName || "Not added yet"}
                  />

                  <ProfileDetail
                    icon={Mail}
                    label="Email address"
                    value={email}
                  />

                  <ProfileDetail
                    icon={Phone}
                    label="Phone number"
                    value={phone}
                  />

                  <ProfileDetail
                    icon={MapPin}
                    label="Preferred location"
                    value={location || "Not added yet"}
                  />
                </div>
              </section>

              {/* Provider onboarding */}
              {!hasProviderAccess && (
                <section className="relative overflow-hidden rounded-[24px] border border-[#087D5A]/65 bg-[#06251C] p-5 sm:p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-[#00D995]/[0.09] blur-[85px]"
                  />

                  <div className="relative flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#20D99B]/40 bg-[#073B2B] text-[#20E6A2]">
                      <BriefcaseBusiness size={21} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#20D99B]">
                        Grow with Provia
                      </p>

                      <h2 className="mt-1.5 text-[17px] font-bold text-[#F0F8F2]">
                        Become a Provider
                      </h2>

                      <p className="mt-2 max-w-xl text-[11px] leading-5 text-[#9DBBAA] sm:text-[12px]">
                        Offer your skills, receive bookings and build your
                        professional presence on Provia.
                      </p>

                      <Link
                        href="/providers/onboarding"
                        className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#20D99B]/65 px-4 py-2.5 text-[11px] font-semibold text-[#8EF2C5] transition hover:border-[#20D99B] hover:bg-[#0B3B2B]/60"
                      >
                        Get started
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </section>
              )}
            </div>

            <div className="min-w-0 space-y-5">
              {/* Account information */}
              <section className="rounded-[24px] border border-[#174735] bg-[#061E17]/90 p-5 sm:p-6">
                <SectionHeading
                  eyebrow="Account"
                  title="Security and support"
                />

                <div className="mt-3 divide-y divide-white/[0.06]">
                  <AccountRow
                    icon={ShieldCheck}
                    title="Account security"
                    description="Your account is protected by Provia sign-in."
                  />

                  <AccountRow
                    icon={CircleHelp}
                    title="Help and support"
                    description="Support information for your Provia account."
                  />

                  <AccountRow
                    icon={Clock3}
                    title="Your activity"
                    description="Review your bookings and activity in their respective sections."
                  />
                </div>
              </section>

              {/* Account overview */}
              <section className="rounded-[24px] border border-[#174735] bg-[#061E17]/90 p-5 sm:p-6">
                <SectionHeading
                  eyebrow="Your workspace"
                  title="Your Provia account"
                />

                <p className="mt-3 text-[12px] leading-6 text-[#91AA9B]">
                  Your Provia account gives you one place to manage the
                  professional services you book and, if you choose, the
                  services you offer.
                </p>

                <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#087D5A]/35 bg-[#041A13] px-3.5 py-3">
                  <BadgeCheck size={16} className="shrink-0 text-[#20D99B]" />
                  <p className="text-[11px] font-medium text-[#B7D2C1]">
                    One account. Multiple capabilities.
                  </p>
                </div>
              </section>
            </div>
          </div>

          <div className="mt-6">
            <LogoutButton />
          </div>

          <p className="mt-6 text-center text-[10px] text-[#607D6E]">
            Provia Customer Workspace
          </p>
        </>
      )}
    </main>
  );
}
