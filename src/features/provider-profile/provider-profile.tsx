"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  ChevronRight,
  FileBadge,
  MapPin,
  Pencil,
  ShieldCheck,
  Star,
  Wallet,
} from "lucide-react";

import { useCurrentUser } from "@/features/home/hooks/use-current-user";
import { useProviderProfile } from "./hooks/use-provider-profile";
import LogoutButton from "@/components/auth/logout-button";

function StatusPill({ verified, label }: { verified: boolean; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold ${
        verified
          ? "border-[#285B45] bg-[#153629] text-[#A9D5B8]"
          : "border-[#51452F] bg-[#302A20] text-[#D2BD8B]"
      }`}
    >
      <ShieldCheck size={13} />
      {label}
    </span>
  );
}

function ActionRow({
  href,
  icon: Icon,
  title,
  description,
  meta,
}: {
  href: string;
  icon: React.ElementType;
  title: string;
  description: string;
  meta?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-w-0 items-center gap-3.5 rounded-2xl border border-[#193B31] bg-[#09241D] p-4 transition hover:border-[#32664E] hover:bg-[#0D2B22]"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#15392D] text-[#A0C5AD]">
        <Icon size={19} strokeWidth={1.8} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block break-words text-[13px] font-semibold text-[#E7EEE8]">
          {title}
        </span>

        <span className="mt-1 block text-[11px] leading-[1.5] text-[#91A99C]">
          {description}
        </span>

        {meta && (
          <span className="mt-1.5 block text-[10px] font-medium text-[#9AC5A9]">
            {meta}
          </span>
        )}
      </span>

      <ChevronRight
        size={17}
        className="shrink-0 text-[#718B7E] transition group-hover:translate-x-0.5 group-hover:text-[#A7CBB4]"
      />
    </Link>
  );
}

export default function ProviderProfile() {
  const {
    data: providerData,
    isLoading: providerLoading,
    isError: providerError,
    refetch,
  } = useProviderProfile();

  const { data: user, isLoading: userLoading } = useCurrentUser();

  const profile = providerData?.profile;
  const publicProfile = providerData?.publicProfile;

  const fullName =
    profile?.displayName ||
    [profile?.firstName, profile?.lastName].filter(Boolean).join(" ") ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    "Provider";

  const initials = fullName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const location = [user?.city, user?.state, user?.country]
    .filter(Boolean)
    .join(", ");

  const loading = providerLoading || userLoading;

  if (providerError) {
    return (
      <main className="w-full min-w-0 px-4 pb-8 pt-5">
        <section className="rounded-3xl border border-[#54332F] bg-[#241A19] p-5">
          <h1 className="text-lg font-semibold text-[#F1E8E5]">
            We couldn't load your profile
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#BDA49D]">
            Your profile has not been changed. Please try loading it again.
          </p>

          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-4 rounded-xl border border-[#76524A] px-4 py-2.5 text-sm font-semibold text-[#F0D6CE]"
          >
            Try again
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="w-full min-w-0 px-4 pb-8 pt-5">
      <header className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#80B397]">
          Provider account
        </p>

        <div className="mt-2 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-[29px] font-bold leading-tight tracking-[-0.045em] text-[#F1F5F0]">
              My Profile
            </h1>

            <p className="mt-1 text-[12px] text-[#8FA99B]">
              Your professional identity on Provia.
            </p>
          </div>

          <Link
            href="/providers/profile/edit"
            aria-label="Edit profile"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#28513F] bg-[#102D23] text-[#A4C7B1] transition hover:bg-[#173B2D]"
          >
            <Pencil size={16} />
          </Link>
        </div>
      </header>

      {/* Identity */}
      <section className="relative overflow-hidden rounded-[25px] border border-[#20503E] bg-[linear-gradient(145deg,#10382B,#0B2A21_65%,#09231C)] p-5">
        <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-[#72B38C]/[0.08] blur-3xl" />

        <div className="relative flex min-w-0 items-center gap-4">
          <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#6DAE8B]/60 bg-[#183F30] text-xl font-bold text-[#E5EFE6]">
            {initials || "P"}
          </div>

          <div className="min-w-0 flex-1">
            {loading ? (
              <>
                <div className="h-5 w-36 animate-pulse rounded bg-white/10" />
                <div className="mt-2 h-3 w-28 animate-pulse rounded bg-white/10" />
              </>
            ) : (
              <>
                <h2 className="break-words text-[19px] font-bold leading-tight tracking-tight text-[#F1F5F0]">
                  {fullName}
                </h2>

                <p className="mt-1 break-words text-[12px] text-[#A9C2B4]">
                  {profile?.category || "Professional service provider"}
                </p>

                {location && (
                  <p className="mt-2 flex min-w-0 items-center gap-1.5 text-[11px] text-[#8FA99B]">
                    <MapPin size={12} className="shrink-0" />
                    <span className="truncate">{location}</span>
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        <div className="relative mt-5 flex flex-wrap gap-2">
          {!loading && (
            <>
              <StatusPill
                verified={profile?.verified === true}
                label={profile?.verified === true ? "Verified" : "Not verified"}
              />

              {publicProfile ? (
                <StatusPill
                  verified={publicProfile.skillsVerified === true}
                  label={
                    publicProfile.skillsVerified
                      ? "Skills verified"
                      : "Skills not verified"
                  }
                />
              ) : (
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-[#A7B8AD]">
                  Skills status unavailable
                </span>
              )}
            </>
          )}
        </div>
      </section>

      {/* Contact information */}
      <section className="mt-4 rounded-[23px] border border-[#193B31] bg-[#09241D] p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#82AD95]">
              Account details
            </p>

            <h2 className="mt-1.5 text-[15px] font-semibold text-[#E8EFE9]">
              Contact information
            </h2>
          </div>

          <Link
            href="/providers/profile/edit"
            className="text-[11px] font-semibold text-[#9BC5AA]"
          >
            Edit
          </Link>
        </div>

        <div className="mt-4 space-y-3">
          <div className="min-w-0">
            <p className="text-[10px] text-[#789487]">Email address</p>

            <p className="mt-1 break-all text-[13px] text-[#DCE7DE]">
              {profile?.email || user?.email || "Not provided"}
            </p>
          </div>

          <div className="h-px bg-white/[0.055]" />

          <div className="min-w-0">
            <p className="text-[10px] text-[#789487]">Phone number</p>

            <p className="mt-1 break-words text-[13px] text-[#DCE7DE]">
              {profile?.phone || user?.phone || "Not provided"}
            </p>
          </div>
        </div>
      </section>

      {/* Professional overview */}
      <section className="mt-4 rounded-[23px] border border-[#193B31] bg-[#09241D] p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#82AD95]">
          Professional overview
        </p>

        <h2 className="mt-1.5 text-[15px] font-semibold text-[#E8EFE9]">
          Your professional profile
        </h2>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="min-w-0 rounded-2xl border border-white/[0.05] bg-[#061E19]/60 p-3.5">
            <Star size={16} className="text-[#C5AD7C]" />

            <p className="mt-3 text-[19px] font-bold text-[#EDF2EC]">
              {loading ? "—" : (profile?.averageRating ?? 0).toFixed(1)}
            </p>

            <p className="mt-1 text-[10px] text-[#8FA99B]">
              {profile?.ratingCount ?? 0} reviews
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-white/[0.05] bg-[#061E19]/60 p-3.5">
            <BriefcaseBusiness size={16} className="text-[#9ABDA7]" />

            <p className="mt-3 text-[19px] font-bold text-[#EDF2EC]">
              {loading
                ? "—"
                : profile?.yearsOfExperience != null
                  ? `${profile.yearsOfExperience} yrs`
                  : "—"}
            </p>

            <p className="mt-1 text-[10px] text-[#8FA99B]">Experience</p>
          </div>
        </div>

        {profile?.description && (
          <div className="mt-4 border-t border-white/[0.06] pt-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#82AD95]">
              About
            </p>

            <p className="mt-2 whitespace-pre-wrap break-words text-[12px] leading-6 text-[#A8BBAF]">
              {profile.description}
            </p>
          </div>
        )}
      </section>

      {/* Credentials */}
      <section className="mt-7">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#82AD95]">
          Professional credentials
        </p>

        <h2 className="mb-4 mt-1.5 text-[17px] font-semibold text-[#E8EFE9]">
          Build trust with customers
        </h2>

        <div className="space-y-2.5">
          <ActionRow
            href="/providers/profile/qualifications"
            icon={Award}
            title="My qualifications"
            description="Add, update and view your educational or professional qualifications."
          />

          <ActionRow
            href="/providers/profile/certifications"
            icon={FileBadge}
            title="My certifications"
            description="Manage professional certificates and their expiry dates."
          />

          <ActionRow
            href="/providers/profile/skill-verification"
            icon={ShieldCheck}
            title="Skills verification"
            description="Review your skills assessment and verification status."
          />
        </div>
      </section>

      {/* Workspace */}
      <section className="mt-7">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#82AD95]">
          Workspace
        </p>

        <h2 className="mb-4 mt-1.5 text-[17px] font-semibold text-[#E8EFE9]">
          Manage your work
        </h2>

        <div className="space-y-2.5">
          <ActionRow
            href="/providers/services"
            icon={BriefcaseBusiness}
            title="Manage services"
            description="Review your listed services, prices and availability."
          />

          <ActionRow
            href="/providers/earnings"
            icon={Wallet}
            title="Earnings and wallet"
            description="View your balance, transactions and withdrawal history."
          />
        </div>
      </section>

      <p className="mt-8 flex items-center justify-center gap-1.5 text-[10px] text-[#607D6E]">
        Provia Provider Workspace <ArrowUpRight size={11} />
      </p>
      <LogoutButton />
    </main>
  );
}
