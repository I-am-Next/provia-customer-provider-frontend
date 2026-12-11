import { BadgeCheck, BriefcaseBusiness, Wrench } from "lucide-react";

type Props = {
  providerName: string;
  providerCategory?: string | null;
  verified?: boolean;
  serviceName: string;
  serviceDescription?: string | null;
  servicePrice: number;
};

export default function BookingProviderSummary({
  providerName,
  providerCategory,
  verified = false,
  serviceName,
  serviceDescription,
  servicePrice,
}: Props) {
  const formattedPrice = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(servicePrice);

  return (
    <section className="rounded-2xl border border-[#174735] bg-[#061E17] p-4 sm:p-5">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#087D5A]/50 bg-[#08291E] text-[#20D99B]">
          <BriefcaseBusiness size={19} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h2 className="truncate text-sm font-bold text-[#EDF7F0] sm:text-base">
              {providerName}
            </h2>

            {verified && (
              <BadgeCheck
                size={15}
                className="shrink-0 text-[#20D99B]"
                aria-label="Verified provider"
              />
            )}
          </div>

          {providerCategory && (
            <p className="mt-0.5 truncate text-[11px] text-[#91AA9B]">
              {providerCategory}
            </p>
          )}
        </div>

        <div className="hidden shrink-0 text-right sm:block">
          <p className="text-[9px] uppercase tracking-wider text-[#78998A]">
            Listed price
          </p>
          <p className="mt-1 text-sm font-bold text-[#8EF2C5]">
            {formattedPrice}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3 border-t border-[#174735] pt-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <Wrench size={16} className="mt-0.5 shrink-0 text-[#20D99B]" />

          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#E5F2E9]">
              {serviceName}
            </p>

            {serviceDescription && (
              <p className="mt-1 line-clamp-2 text-[10px] leading-5 text-[#91AA9B]">
                {serviceDescription}
              </p>
            )}
          </div>
        </div>

        <p className="shrink-0 text-xs font-bold text-[#8EF2C5] sm:hidden">
          {formattedPrice}
        </p>
      </div>

      <p className="mt-3 border-t border-[#174735]/70 pt-3 text-[10px] text-[#78998A]">
        Listed service price · Final quote may be confirmed by the provider
      </p>
    </section>
  );
}
