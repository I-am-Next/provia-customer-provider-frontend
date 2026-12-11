"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";

import { ProviderTopBar } from "@/components/provider/provider-ui";

type Props = {
  firstName: string;
  location: string;
  loading: boolean;
};

export default function ProviderDashboardHeader({
  firstName,
  location,
  loading,
}: Props) {
  const name =
    firstName && firstName.toLowerCase() !== "there" ? firstName.trim() : "";

  return (
    <header className="pt-2">
      <ProviderTopBar />

      <section className="relative isolate mt-4 min-h-[210px] overflow-hidden rounded-[25px] border border-[#20503D] bg-[linear-gradient(135deg,#103D30_0%,#0B3025_55%,#071F18_100%)] shadow-[0_12px_32px_rgba(0,0,0,0.16)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-12 h-52 w-52 rounded-full bg-[#78C99D]/[0.10] blur-[70px]"
        />

        <div className="pointer-events-none absolute inset-y-0 right-0 w-[62%]">
          <Image
            src="/images/branding/provider-hero.png"
            alt=""
            fill
            priority
            sizes="(max-width: 480px) 62vw, 280px"
            className="object-cover object-right-bottom"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#103D30] via-[#103D30]/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#08271E]/65 to-transparent" />
        </div>

        <div className="relative z-10 flex min-h-[210px] flex-col justify-center px-5 py-5">
          <div className="max-w-[70%]">
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8FC9A5]">
              Provider dashboard
            </p>

            <h1 className="mt-4 text-[26px] font-bold leading-[1.12] tracking-[-1px] text-[#F0F5F0]">
              Welcome back
              {!loading && name && (
                <span className="mt-1 block text-[28px] leading-tight text-[#A8D8B7]">
                  {name}.
                </span>
              )}
              {!loading && !name && <span className="text-[#A8D8B7]">.</span>}
            </h1>

            <p className="mt-2.5 max-w-[205px] text-[11px] leading-[1.65] text-[#C0D8CA]">
              Let&apos;s keep growing your business.
            </p>

            {location && (
              <div className="mt-3.5 flex items-center gap-1.5 text-[10px] font-medium text-[#A8D8B7]">
                <MapPin size={13} strokeWidth={1.8} />
                <span className="truncate">{location}</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </header>
  );
}
