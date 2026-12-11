"use client";

import Link from "next/link";
import { ArrowUpRight, CarFront, House, Zap, Wrench } from "lucide-react";

import { useProviderServices } from "@/features/provider-services/hooks/use-provider-services";

function getServiceIcon(categoryName: string) {
  const category = categoryName.toLowerCase();

  if (category.includes("clean") || category.includes("home")) {
    return House;
  }

  if (category.includes("electric")) {
    return Zap;
  }

  if (category.includes("car") || category.includes("auto")) {
    return CarFront;
  }

  return Wrench;
}

export default function ProviderTrendingServices() {
  const { data: services = [], isLoading, isError } = useProviderServices();

  const activeServices = services
    .filter((service) => service.active)
    .slice(0, 4);

  return (
    <section className="relative overflow-hidden rounded-[21px] border border-[#176D48]/50 bg-[radial-gradient(ellipse_at_0%_0%,rgba(0,255,133,.07),transparent_55%),linear-gradient(135deg,#0C2B22_0%,#091F1A_100%)] p-4 shadow-[0_10px_26px_rgba(0,0,0,.20),inset_0_1px_0_rgba(0,255,133,.06)] sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold tracking-tight text-white sm:text-lg">
            Your services
          </h2>

          <p className="mt-1 text-[11px] text-[#A9C9B7]">
            Services you currently offer
          </p>
        </div>

        <Link
          href="/providers/services"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#00FF85] transition hover:text-white"
        >
          Manage <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {isLoading ? (
        <div className="scrollbar-hide flex gap-2.5 overflow-x-auto pb-1">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-[108px] w-[108px] shrink-0 animate-pulse rounded-[17px] border border-[#168452]/30 bg-[#10382A]"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-[16px] border border-red-400/20 bg-red-400/[0.05] p-4">
          <p className="text-xs text-red-300">
            We couldn&apos;t load your services.
          </p>

          <Link
            href="/providers/services"
            className="mt-2 inline-block text-xs font-bold text-[#00FF85]"
          >
            Open service management
          </Link>
        </div>
      ) : activeServices.length === 0 ? (
        <div className="rounded-[16px] border border-[#168452]/30 bg-[#103126] p-4">
          <p className="text-sm font-bold text-white">No active services yet</p>

          <p className="mt-1 text-xs leading-5 text-[#B8D5C4]">
            Add or activate a service so customers can find what you offer.
          </p>

          <Link
            href="/providers/services"
            className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#00FF85]"
          >
            Manage services <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="scrollbar-hide flex gap-2.5 overflow-x-auto pb-1">
          {activeServices.map((service) => {
            const Icon = getServiceIcon(service.categoryName);

            return (
              <Link
                key={service.id}
                href="/providers/services"
                className="group flex min-h-[108px] w-[108px] shrink-0 flex-col items-start justify-between rounded-[17px] border border-[#187B50]/55 bg-gradient-to-br from-[#12402F] via-[#0E3327] to-[#09251C] p-3 shadow-[inset_0_1px_0_rgba(0,255,133,.08)] transition-all duration-200 hover:border-[#00FF85]/65 hover:shadow-[0_5px_18px_rgba(0,255,133,.10)]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-[13px] border border-[#00FF85]/25 bg-[#00E676]/15 text-[#00FF85] shadow-[0_0_14px_rgba(0,255,133,.08)]">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>

                <span className="line-clamp-2 text-left text-xs font-bold leading-4 text-white">
                  {service.serviceName}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
