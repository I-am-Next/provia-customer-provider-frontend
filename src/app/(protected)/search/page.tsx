import { Suspense } from "react";

import { ProviderCardSkeleton } from "@/features/home/components/provider-card-skeleton";
import { SearchResults } from "@/features/search/components/search-results";

function SearchPageFallback() {
  return (
    <main className="min-h-screen w-full px-4 pb-8 pt-7 text-[#F1F6F1] sm:px-6">
      <div className="mx-auto w-full max-w-4xl">
        <div className="mb-7">
          <div className="h-3 w-36 animate-pulse rounded bg-[#285943]" />

          <div className="mt-4 h-8 w-72 animate-pulse rounded bg-[#103629]" />

          <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-[#103629]" />
        </div>

        <div className="mb-8 h-14 animate-pulse rounded-2xl border border-[#285943] bg-[#0A2B21]" />

        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <ProviderCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchPageFallback />}>
      <SearchResults />
    </Suspense>
  );
}
