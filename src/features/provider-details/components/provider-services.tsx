"use client";

import { ArrowRight, Wrench } from "lucide-react";
import type { ProviderService } from "@/api/types/provider-service";

type Props = {
  services: ProviderService[];
  isLoading?: boolean;
  onBookService: (service: ProviderService) => void;
};

export default function ProviderServices({
  services,
  isLoading = false,
  onBookService,
}: Props) {
  if (isLoading) {
    return (
      <div className="space-y-3 p-5">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-32 animate-pulse rounded-2xl bg-[#08251B]"
          />
        ))}
      </div>
    );
  }

  const activeServices = services.filter((service) => service.active);

  if (activeServices.length === 0) {
    return (
      <div className="px-5 py-14 text-center">
        <Wrench className="mx-auto text-[#20D99B]" size={30} />
        <h3 className="mt-3 font-semibold text-[#EDF7F0]">
          No services listed
        </h3>
        <p className="mt-1 text-xs text-[#91AA9B]">
          This provider has not published any active services yet.
        </p>
      </div>
    );
  }

  return (
    <section className="grid gap-3 p-4 sm:grid-cols-2 sm:p-6">
      {activeServices.map((service) => (
        <article
          key={service.id}
          className="flex min-w-0 flex-col rounded-2xl border border-[#174735] bg-[#041A13] p-4 transition hover:border-[#20D99B]/50"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#087D5A]/50 bg-[#08291E] text-[#20D99B]">
                <Wrench size={19} />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#EDF7F0]">
                  {service.serviceName}
                </h3>
                {service.categoryName && (
                  <p className="mt-1 text-[10px] text-[#20D99B]">
                    {service.categoryName}
                  </p>
                )}
              </div>
            </div>
            <p className="shrink-0 text-sm font-bold text-[#8EF2C5]">
              ₦{service.price.toLocaleString("en-NG")}
            </p>
          </div>

          {service.serviceDescription && (
            <p className="mt-4 line-clamp-3 text-xs leading-5 text-[#91AA9B]">
              {service.serviceDescription}
            </p>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <p className="text-[10px] text-[#78998A]">
              {service.serviceMode === "BOTH"
                ? "On-site and remote"
                : service.serviceMode === "REMOTE"
                  ? "Remote service"
                  : "On-site service"}
            </p>

            <button
              type="button"
              onClick={() => onBookService(service)}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#20D99B]/65 px-3.5 py-2.5 text-[11px] font-semibold text-[#8EF2C5] transition hover:border-[#20D99B] hover:bg-[#20D99B]/[0.06]"
            >
              Book service
              <ArrowRight size={14} />
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
