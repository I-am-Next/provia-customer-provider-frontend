"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BriefcaseBusiness,
  ChevronRight,
  Wrench,
} from "lucide-react";

import { useCategoryDetails } from "@/features/home/hooks/use-category-details";

export function CategoryDetails() {
  const params = useParams<{ categoryId: string }>();
  const categoryId = params.categoryId;

  const {
    data: category,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useCategoryDetails(categoryId);

  if (isLoading) {
    return (
      <main className="min-h-screen px-5 pb-32 pt-8 text-[#F1F6F1]">
        <div className="mx-auto max-w-3xl animate-pulse space-y-6">
          <div className="h-5 w-24 rounded bg-white/10" />
          <div className="h-12 w-3/4 rounded bg-white/10" />
          <div className="h-20 rounded-2xl bg-white/10" />
          <div className="h-28 rounded-2xl bg-white/10" />
          <div className="h-28 rounded-2xl bg-white/10" />
        </div>
      </main>
    );
  }

  if (isError || !category) {
    return (
      <main className="min-h-screen px-5 pb-32 pt-8 text-[#F1F6F1]">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/home"
            className="inline-flex items-center gap-2 text-sm text-[#A8C8B2] transition hover:text-[#D0E4D5]"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <div className="mt-10 rounded-3xl border border-[#285943] bg-[#0A2B21] p-6 text-center">
            <h1 className="text-xl font-semibold">
              Unable to load this category
            </h1>

            <p className="mt-2 text-sm text-[#91AA9B]">
              We couldn't retrieve the category information. Please try again.
            </p>

            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isFetching}
              className="mt-5 rounded-xl border border-[#38654B] bg-[#164332] px-5 py-3 text-sm font-semibold text-[#E1EEE4] transition hover:bg-[#1C4B37] disabled:opacity-50"
            >
              {isFetching ? "Retrying..." : "Try again"}
            </button>
          </div>
        </div>
      </main>
    );
  }

  const activeServices = category.services.filter((service) => service.active);

  return (
    <main className="min-h-screen w-full px-5 pb-32 pt-8 text-[#F1F6F1] sm:px-6">
      <div className="mx-auto w-full max-w-3xl">
        <Link
          href="/home"
          className="inline-flex items-center gap-2 text-sm text-[#A8C8B2] transition hover:text-[#D0E4D5]"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <section className="mt-8">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#285943] bg-[#103629] text-[#A8C8B2]">
            <BriefcaseBusiness size={26} strokeWidth={1.7} />
          </div>

          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8FC9A5]">
            Explore category
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {category.name}
          </h1>

          {category.description && (
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#A9C0B2]">
              {category.description}
            </p>
          )}
        </section>

        <section className="mt-9">
          <div className="mb-5 flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8FC9A5]">
                Choose what you need
              </p>
              <h2 className="mt-1 text-lg font-bold text-[#F1F6F1]">
                Available Services
              </h2>
            </div>

            <span className="shrink-0 text-xs text-[#91AA9B]">
              {activeServices.length}{" "}
              {activeServices.length === 1 ? "service" : "services"}
            </span>
          </div>

          {activeServices.length === 0 ? (
            <div className="rounded-2xl border border-[#285943] bg-[#0A2B21] px-5 py-8 text-center">
              <BriefcaseBusiness className="mx-auto h-7 w-7 text-[#8FC9A5]" />

              <p className="mt-3 text-sm font-semibold text-[#E1EEE4]">
                No services available yet
              </p>

              <p className="mt-2 text-xs leading-5 text-[#91AA9B]">
                Services in this category will appear here when they become
                available.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {activeServices.map((service) => {
                const searchParams = new URLSearchParams({
                  serviceItemId: service.id,
                  serviceName: service.name,
                });

                return (
                  <Link
                    key={service.id}
                    href={`/search?${searchParams.toString()}`}
                    className="
                      group flex min-w-0 items-center gap-4
                      rounded-2xl border border-[#285943]
                      bg-gradient-to-br from-[#103629] via-[#0B2B21] to-[#081F19]
                      p-4 transition duration-200
                      hover:border-[#47765B]
                      hover:bg-[#103629]
                      active:scale-[0.99]
                      focus-visible:outline-none
                      focus-visible:ring-2 focus-visible:ring-[#8FC9A5]
                    "
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#285943] bg-[#0A3025] text-[#A8C8B2] transition group-hover:bg-[#164332]">
                      <Wrench size={19} strokeWidth={1.8} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-[#EAF2EC]">
                        {service.name}
                      </span>

                      {service.description && (
                        <span className="mt-1 line-clamp-2 block text-xs leading-5 text-[#91AA9B]">
                          {service.description}
                        </span>
                      )}

                      <span className="mt-2 block text-[10px] font-medium text-[#A8C8B2]">
                        View professionals
                      </span>
                    </span>

                    <ChevronRight
                      size={19}
                      className="shrink-0 text-[#8FAF9C] transition group-hover:translate-x-0.5 group-hover:text-[#D0E4D5]"
                    />
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
