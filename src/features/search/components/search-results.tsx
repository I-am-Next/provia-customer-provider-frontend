"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, SearchX, MapPin } from "lucide-react";

import { ProviderCard } from "@/features/home/components/provider-card";
import { ProviderCardSkeleton } from "@/features/home/components/provider-card-skeleton";
import { useCurrentUser } from "@/features/home/hooks/use-current-user";
import { useProviderSearch } from "@/features/search/hooks/use-provider-search";

import { SearchInput } from "./search-input";
import { SearchPagination } from "./search-pagination";

export function SearchResults() {
  const searchParams = useSearchParams();

  const query = searchParams.get("q")?.trim() ?? "";
  const categoryId = searchParams.get("categoryId") ?? undefined;
  const serviceItemId = searchParams.get("serviceItemId") ?? undefined;
  const serviceName = searchParams.get("serviceName")?.trim() ?? "";

  const [page, setPage] = useState(0);

  const currentUser = useCurrentUser();

  const hasSearchCriteria = Boolean(query || categoryId || serviceItemId);

  const { data, isPending, isError, error, refetch, isFetching } =
    useProviderSearch(query, page, categoryId, serviceItemId);

  useEffect(() => {
    setPage(0);
  }, [query, categoryId, serviceItemId]);

  const locationParts = [
    currentUser.data?.city,
    currentUser.data?.state,
  ].filter(Boolean);

  const locationLabel = locationParts.join(", ");

  const resultsTitle = serviceName
    ? `Professionals offering ${serviceName}`
    : categoryId
      ? "Professionals in this category"
      : query
        ? "Search results"
        : "Find a professional";

  return (
    <main className="min-h-screen w-full px-4 pb-8 pt-7 text-[#F1F6F1] sm:px-6">
      <div className="mx-auto w-full max-w-4xl">
        <header>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8CC6A0]">
            Provia Marketplace
          </p>

          <h1 className="mt-2 text-[25px] font-bold leading-tight tracking-tight text-[#F1F6F1] sm:text-3xl">
            Find the right professional
          </h1>

          <p className="mt-2 max-w-md text-[12px] leading-5 text-[#A9C0B2]">
            Discover professionals offering the services you need.
          </p>

          {locationLabel && (
            <div className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#285943] bg-[#0A2B21] px-3 py-1.5 text-[10px] text-[#B8CDBE]">
              <MapPin size={12} className="shrink-0 text-[#8FC9A5]" />
              <span className="truncate">
                Showing professionals around {locationLabel}
              </span>
            </div>
          )}
        </header>

        <div className="relative z-20 mt-6">
          <SearchInput initialValue={query} />
        </div>

        {!hasSearchCriteria ? (
          <div className="mt-16 flex flex-col items-center px-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#285943] bg-[#103629] text-[#A8C8B2]">
              <SearchX className="h-7 w-7" strokeWidth={1.7} />
            </div>

            <h2 className="mt-5 text-[15px] font-semibold text-[#F1F6F1]">
              What service do you need?
            </h2>

            <p className="mt-2 max-w-[290px] text-[12px] leading-5 text-[#91AA9B]">
              Search for a service or professional, or choose a service from one
              of the categories on the home page.
            </p>
          </div>
        ) : (
          <section className="mt-8">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8CC6A0]">
                  Marketplace results
                </p>

                <h2 className="mt-1 text-[17px] font-bold text-[#F1F6F1]">
                  {resultsTitle}
                </h2>

                {!isPending && !isError && data && (
                  <p className="mt-1 text-[11px] text-[#91AA9B]">
                    {data.totalElements}{" "}
                    {data.totalElements === 1
                      ? "professional"
                      : "professionals"}{" "}
                    found
                    {locationLabel ? ` in ${locationLabel}` : ""}
                  </p>
                )}
              </div>

              {isFetching && !isPending && (
                <span className="text-[10px] text-[#8FAF9C]">
                  Updating results...
                </span>
              )}
            </div>

            {isPending ? (
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, index) => (
                  <ProviderCardSkeleton key={index} />
                ))}
              </div>
            ) : isError ? (
              <div className="rounded-[22px] border border-[#285943] bg-[#0A2B21] p-5">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#A8C8B2]" />

                  <div>
                    <h3 className="text-[13px] font-semibold text-[#EAF2EC]">
                      We couldn't load professionals
                    </h3>

                    <p className="mt-1 text-[11px] leading-5 text-[#91AA9B]">
                      {error instanceof Error
                        ? error.message
                        : "Something went wrong. Please try again."}
                    </p>

                    <button
                      type="button"
                      onClick={() => void refetch()}
                      className="mt-4 rounded-xl border border-[#38654B] bg-[#164332] px-4 py-2 text-[11px] font-semibold text-[#E1EEE4] transition hover:bg-[#1C4B37] active:scale-[0.98]"
                    >
                      Try again
                    </button>
                  </div>
                </div>
              </div>
            ) : data?.content.length ? (
              <>
                <div className="space-y-4">
                  {data.content.map((provider) => (
                    <ProviderCard
                      key={provider.providerId}
                      provider={provider}
                    />
                  ))}
                </div>

                <SearchPagination
                  page={data.page}
                  totalPages={data.totalPages}
                  onPageChange={setPage}
                />
              </>
            ) : (
              <div className="rounded-[22px] border border-[#285943] bg-[#0A2B21] px-5 py-12 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#103629] text-[#A8C8B2]">
                  <SearchX className="h-6 w-6" />
                </div>

                <h3 className="mt-4 text-[14px] font-semibold text-[#F1F6F1]">
                  No professionals found
                </h3>

                <p className="mx-auto mt-2 max-w-[300px] text-[11px] leading-5 text-[#91AA9B]">
                  {serviceName
                    ? `We couldn't find professionals offering ${serviceName}${locationLabel ? ` around ${locationLabel}` : ""}. Try another service or check back later.`
                    : query
                      ? `We couldn't find professionals matching "${query}". Try a different search term.`
                      : "We couldn't find professionals for this selection. Try another service or check back later."}
                </p>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
