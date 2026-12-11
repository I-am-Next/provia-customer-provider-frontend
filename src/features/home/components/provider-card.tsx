"use client";

import Image from "next/image";
import Link from "next/link";

import {
  BadgeCheck,
  BriefcaseBusiness,
  MapPin,
  Star,
  UserRound,
} from "lucide-react";

import type { ProviderSearchItem } from "@/api/types/provider-search";

type Props = {
  provider: ProviderSearchItem;
};

function getMediaContentUrl(mediaId: string | null): string | null {
  if (!mediaId) return null;

  const baseUrl = process.env.NEXT_PUBLIC_API_GATEWAY_URL;

  if (!baseUrl) return null;

  return `${baseUrl.replace(/\/+$/, "")}/media/${encodeURIComponent(mediaId)}/content`;
}

function formatPrice(price: number | null): string {
  if (price === null || !Number.isFinite(price)) {
    return "Price on request";
  }

  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);
}

export function ProviderCard({ provider }: Props) {
  const primaryService = provider.services?.find((service) => service.active);

  const serviceName =
    primaryService?.serviceName ||
    primaryService?.categoryName ||
    "Professional service";

  const location =
    [provider.city, provider.state].filter(Boolean).join(", ") ||
    provider.location ||
    "Location not provided";

  const photoUrl = getMediaContentUrl(provider.profilePhotoMediaId);

  const price = formatPrice(
    provider.startingPrice ?? primaryService?.price ?? null,
  );

  return (
    <article
      className="
        group flex min-w-0 flex-col overflow-hidden
        rounded-2xl border border-[#174B36]
        bg-[#071F18]/90 p-3.5
        transition-all duration-200
        hover:border-[#00E5A0]/55
        hover:shadow-[0_8px_28px_rgba(0,229,160,0.045)]
      "
    >
      <div className="flex min-w-0 items-start gap-3">
        <div className="relative h-[62px] w-[62px] shrink-0">
          <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-[#087A55]/75 bg-[#061812]">
            {photoUrl ? (
              <Image
                src={photoUrl}
                alt={`${provider.providerName} profile photo`}
                width={62}
                height={62}
                unoptimized
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound className="h-7 w-7 text-[#39FFC0]" />
            )}
          </div>

          {provider.verified && (
            <span
              aria-label="Verified professional"
              className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#071F18] bg-[#071F18] text-[#39FFC0]"
            >
              <BadgeCheck className="h-4 w-4" />
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex min-w-0 items-center gap-1">
                <h3 className="truncate text-[12px] font-bold text-[#F4FFF8]">
                  {provider.providerName}
                </h3>
                {provider.verified && (
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#39FFC0]" />
                )}
              </div>

              <p className="mt-1 truncate text-[10px] text-[#9CB9A8]">
                {serviceName}
              </p>
            </div>

            <span className="max-w-[115px] shrink-0 truncate rounded-full border border-[#087A55]/75 bg-transparent px-2 py-1 text-[9px] font-semibold text-[#8BFFD5]">
              {price}
            </span>
          </div>

          <div className="mt-2.5 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-[#FFD166] text-[#FFD166]" />
              <span className="text-[10px] font-bold text-[#F4FFF8]">
                {provider.rating !== null ? provider.rating.toFixed(1) : "New"}
              </span>
              <span className="text-[9px] text-[#829F8F]">
                ({provider.reviewCount})
              </span>
            </div>

            <div className="flex min-w-0 items-center gap-1 text-[9px] text-[#9CB9A8]">
              <MapPin className="h-3 w-3 shrink-0 text-[#39FFC0]" />
              <span className="truncate">{location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex min-w-0 items-center justify-between gap-2 border-t border-[#174B36] pt-3">
        <div className="flex min-w-0 items-center gap-1.5 text-[9px] text-[#9CB9A8]">
          <BriefcaseBusiness className="h-3.5 w-3.5 shrink-0 text-[#39FFC0]" />
          <span className="truncate">
            {provider.yearsOfExperience !== null
              ? `${provider.yearsOfExperience} years experience`
              : "Experience not listed"}
          </span>
        </div>

        <Link
          href={`/professional/${provider.providerId}`}
          className="
            inline-flex min-h-8 shrink-0 items-center justify-center
            rounded-lg border border-[#087A55]/80
            bg-transparent px-3 py-1.5
            text-[10px] font-semibold text-[#8BFFD5]
            transition-all duration-200
            hover:border-[#39FFC0] hover:bg-[#00E5A0]/[0.055]
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-[#39FFC0]
          "
        >
          View profile
        </Link>
      </div>
    </article>
  );
}
