import { BadgeCheck, Map, MapPin, Star, BriefcaseBusiness } from "lucide-react";

import type { PublicProviderProfile } from "@/api/types/provider";
import type { ProviderOperatingLocation } from "@/api/types/provider-location";
import type { ProviderService } from "@/api/types/provider-service";

type Props = {
  provider: PublicProviderProfile;
  location: ProviderOperatingLocation | null;
  services: ProviderService[];
};

export default function ProviderOverview({
  provider,
  location,
  services,
}: Props) {
  const activeServices = services.filter((service) => service.active);

  const address = [location?.addressLine1, location?.addressLine2]
    .filter(Boolean)
    .join(", ");

  const area = [location?.landmark, location?.city, location?.state]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="space-y-7 p-5 sm:p-7">
      <section>
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#20D99B]">
          About
        </p>
        <h2 className="mt-1.5 text-lg font-bold text-[#EDF7F0]">
          About this professional
        </h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#A3B9AA]">
          {provider.description?.trim() ||
            "This provider has not added a description yet."}
        </p>

        {provider.verifiedSkills.length > 0 && (
          <div className="mt-5">
            <p className="mb-3 text-xs font-semibold text-[#D6E8DC]">
              Verified skills
            </p>
            <div className="flex flex-wrap gap-2">
              {provider.verifiedSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#20D99B]/30 px-3 py-2 text-[10px] font-medium text-[#8EF2C5]"
                >
                  <BadgeCheck size={13} />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="border-t border-white/[0.06] pt-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-bold text-[#EDF7F0]">
            Services offered
          </h2>
          <span className="text-[10px] text-[#78998A]">
            {activeServices.length} available
          </span>
        </div>

        {activeServices.length === 0 ? (
          <p className="mt-4 text-xs text-[#91AA9B]">
            No active services have been listed.
          </p>
        ) : (
          <div className="mt-4 space-y-2">
            {activeServices.slice(0, 3).map((service) => (
              <article
                key={service.id}
                className="flex items-center gap-3 rounded-xl border border-[#174735] bg-[#041A13] p-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#087D5A]/40 text-[#20D99B]">
                  <BriefcaseBusiness size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-[#E5F2E9]">
                    {service.serviceName}
                  </p>
                  <p className="mt-1 truncate text-[10px] text-[#78998A]">
                    {service.categoryName}
                  </p>
                </div>
                <p className="shrink-0 text-xs font-bold text-[#8EF2C5]">
                  ₦{service.price.toLocaleString("en-NG")}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-white/[0.06] pt-6">
        <h2 className="text-base font-bold text-[#EDF7F0]">
          Operating location
        </h2>

        {location ? (
          <div className="mt-4 flex gap-3">
            <MapPin size={19} className="mt-0.5 shrink-0 text-[#20D99B]" />
            <div>
              <p className="text-sm font-semibold text-[#DDECE2]">
                {address || location.city}
              </p>
              <p className="mt-1 text-xs text-[#91AA9B]">
                {area || location.country}
              </p>
            </div>
          </div>
        ) : (
          <p className="mt-3 text-xs text-[#91AA9B]">
            Operating location has not been provided.
          </p>
        )}

        {location?.latitude !== null &&
          location?.latitude !== undefined &&
          location?.longitude !== null &&
          location?.longitude !== undefined && (
            <a
              href={`https://www.google.com/maps?q=${location.latitude},${location.longitude}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#20D99B]/45 px-4 py-2.5 text-xs font-semibold text-[#8EF2C5] hover:bg-[#20D99B]/[0.06]"
            >
              <Map size={15} />
              View on map
            </a>
          )}
      </section>

      <section className="border-t border-white/[0.06] pt-6">
        <h2 className="text-base font-bold text-[#EDF7F0]">
          Customer feedback
        </h2>
        <div className="mt-3 flex items-center gap-2 text-xs text-[#91AA9B]">
          <Star size={16} className="text-amber-400" />
          {provider.ratingCount === 0
            ? "No customer reviews yet."
            : `${provider.ratingCount} customer ${
                provider.ratingCount === 1 ? "review" : "reviews"
              }`}
        </div>
      </section>
    </div>
  );
}
