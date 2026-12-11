import { BadgeCheck, Building2, MapPin, UserRound } from "lucide-react";

import type { PublicProviderProfile } from "@/api/types/provider";
import type { ProviderOperatingLocation } from "@/api/types/provider-location";
import { mediaService } from "@/api/services/media.service";

type Props = {
  provider: PublicProviderProfile;
  location: ProviderOperatingLocation | null;
};

function getProviderName(provider: PublicProviderProfile) {
  if (provider.displayName?.trim()) return provider.displayName;
  if (provider.businessName?.trim()) return provider.businessName;

  return (
    [provider.firstName, provider.lastName].filter(Boolean).join(" ") ||
    "Professional provider"
  );
}

export default function ProviderHeader({ provider, location }: Props) {
  const photoId = provider.profilePhotoMediaId ?? provider.businessLogoMediaId;

  const locationLabel = [location?.city, location?.state]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="flex min-w-0 items-center gap-4 sm:gap-5">
      {/* Fixed-size provider photograph */}
      <div
        className="relative h-[76px] w-[76px] min-h-[76px] min-w-[76px] shrink-0 overflow-hidden rounded-2xl border border-[#20D99B]/40 bg-[#0A3022] sm:h-[96px] sm:w-[96px] sm:min-h-[96px] sm:min-w-[96px]"
        style={{ aspectRatio: "1 / 1" }}
      >
        {photoId ? (
          <img
            src={mediaService.getMediaContentUrl(photoId)}
            alt={getProviderName(provider)}
            className="absolute inset-0 block h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#20D99B]">
            {provider.providerType === "BUSINESS" ? (
              <Building2 size={30} />
            ) : (
              <UserRound size={30} />
            )}
          </div>
        )}
      </div>

      {/* Provider information */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <h2 className="break-words text-[17px] font-bold leading-tight tracking-tight text-[#F1F8F3] sm:text-[25px]">
            {getProviderName(provider)}
          </h2>

          {provider.verified && (
            <BadgeCheck
              size={17}
              className="shrink-0 text-[#20D99B] sm:h-5 sm:w-5"
              aria-label="Verified provider"
            />
          )}
        </div>

        <p className="mt-1.5 text-[11px] font-medium text-[#20D99B] sm:text-sm">
          {provider.category || "Professional service provider"}
        </p>

        <div className="mt-2 flex min-w-0 items-center gap-1.5 text-[10px] text-[#9BB6A5] sm:text-xs">
          <MapPin size={13} className="shrink-0 text-[#20D99B]" />
          <span className="truncate">
            {locationLabel || "Location not provided"}
          </span>
        </div>

        {provider.verified && (
          <span className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-[#20D99B]/35 px-2.5 py-1 text-[9px] font-semibold text-[#8EF2C5]">
            <BadgeCheck size={12} />
            Verified professional
          </span>
        )}
      </div>
    </div>
  );
}
