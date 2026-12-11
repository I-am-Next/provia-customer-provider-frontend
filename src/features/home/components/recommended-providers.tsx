"use client";

import Link from "next/link";
import { ArrowRight, RefreshCw } from "lucide-react";

import { ProviderCard } from "./provider-card";
import { ProviderCardSkeleton } from "./provider-card-skeleton";
import { useProviders } from "../hooks/use-providers";

export function RecommendedProviders() {
  const { data, isLoading, isError, refetch, isFetching } = useProviders();

  const providers = data?.content ?? [];

  return (
    <section className="w-full min-w-0">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-[0.19em] text-[#39FFC0]">
            Trusted professionals
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-[#F4FFF8]">
            Recommended for you
          </h2>
          <p className="mt-1 text-[10px] text-[#91B3A0]">
            Professionals near your location
          </p>
        </div>

        <Link
          href="/search"
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#087A55]/75 bg-transparent px-3 py-2 text-[11px] font-semibold text-[#8BFFD5] transition hover:border-[#39FFC0] hover:bg-[#00E5A0]/[0.05]"
        >
          View all
          <ArrowRight size={13} />
        </Link>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-3 xl:grid-cols-2">
        {isLoading &&
          Array.from({ length: 3 }).map((_, index) => (
            <ProviderCardSkeleton key={index} />
          ))}

        {isError && (
          <div className="col-span-full rounded-2xl border border-[#754C43]/60 bg-[#201714]/75 p-4">
            <p className="text-xs text-[#D8C1B8]">
              We couldn't load recommended professionals.
            </p>

            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isFetching}
              className="mt-3 inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#A16B5C]/70 bg-transparent px-3 py-2 text-xs font-semibold text-[#E9C8BC] transition hover:bg-white/[0.035] disabled:opacity-50"
            >
              <RefreshCw
                size={13}
                className={isFetching ? "animate-spin" : ""}
              />
              Try again
            </button>
          </div>
        )}

        {!isLoading && !isError && providers.length === 0 && (
          <div className="col-span-full rounded-2xl border border-[#174B36] bg-[#061812]/85 p-4">
            <p className="text-xs leading-5 text-[#A8C8B7]">
              No professionals are available in your area right now. Please
              check again later.
            </p>
          </div>
        )}

        {!isLoading &&
          !isError &&
          providers.map((provider) => (
            <ProviderCard key={provider.providerId} provider={provider} />
          ))}
      </div>
    </section>
  );
}
