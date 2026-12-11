"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  RefreshCw,
  BriefcaseBusiness,
  CalendarDays,
  ChevronRight,
} from "lucide-react";

import { useProviderDetails } from "../hooks/use-provider-details";
import { useProviderServices } from "../hooks/use-provider-services";
import { useProviderPortfolio } from "../hooks/use-provider-portfolio";
import { useProviderLocation } from "../hooks/use-provider-location";
import { useProviderRatings } from "../hooks/use-provider-ratings";

import type { PublicProviderReview } from "@/api/types/rating";
import type { ProviderService } from "@/api/types/provider-service";

import ProviderGallery from "./provider-gallery";
import ProviderHeader from "./provider-header";
import ProviderStats from "./provider-stats";
import ProviderTabs, { type ProviderProfileTab } from "./provider-tabs";
import ProviderOverview from "./provider-overview";
import ProviderServices from "./provider-services";
import ProviderPortfolio from "./provider-portfolio";
import ProviderReviews from "./provider-reviews";
import ProviderBookingBar from "./provider-booking-bar";

type Props = {
  providerProfileId: string;
};

export default function ProviderDetailsView({ providerProfileId }: Props) {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<ProviderProfileTab>("overview");

  const profileQuery = useProviderDetails(providerProfileId);
  const servicesQuery = useProviderServices(providerProfileId);
  const portfolioQuery = useProviderPortfolio(providerProfileId);
  const locationQuery = useProviderLocation(providerProfileId);
  const ratingsQuery = useProviderRatings(providerProfileId);

  const provider = profileQuery.data;
  const services = servicesQuery.data ?? [];
  const portfolio = portfolioQuery.data?.content ?? [];

  const activeServices = services.filter((service) => service.active);

  const reviews: PublicProviderReview[] = (
    ratingsQuery.data?.content ?? []
  ).map((review) => ({
    id: review.id,
    reviewerRole: review.reviewerRole,
    score: review.score,
    comment: review.comment ?? null,
    createdAt: review.createdAt,
    updatedAt: review.updatedAt,
  }));

  const location = locationQuery.data ?? null;

  function handleBookService(service: ProviderService) {
    const params = new URLSearchParams({
      providerProfileId,
      providerServiceId: service.id,
    });

    router.push(`/booking/new?${params.toString()}`);
  }

  function handleBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/home");
    }
  }

  function handleExploreServices() {
    setActiveTab("services");

    document.getElementById("provider-profile-content")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  if (profileQuery.isLoading) {
    return (
      <main className="min-h-screen w-full bg-[#03140F] px-4 py-6 sm:px-8">
        <div className="mx-auto w-full max-w-[1600px] space-y-5">
          <div className="h-12 w-40 animate-pulse rounded-xl bg-white/[0.04]" />
          <div className="h-64 animate-pulse rounded-[28px] bg-[#08251B]" />
          <div className="h-32 animate-pulse rounded-[24px] bg-[#08251B]" />
          <div className="h-56 animate-pulse rounded-[24px] bg-[#08251B]" />
        </div>
      </main>
    );
  }

  if (profileQuery.isError || !provider) {
    return (
      <main className="flex min-h-screen w-full items-center justify-center bg-[#03140F] px-5">
        <div className="w-full max-w-sm rounded-[26px] border border-[#174735] bg-[#061E17] p-7 text-center">
          <AlertCircle className="mx-auto text-[#20D99B]" size={34} />

          <h1 className="mt-4 text-xl font-bold text-white">
            Unable to load provider
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#91AA9B]">
            We couldn't retrieve this professional's public profile.
          </p>

          <button
            type="button"
            onClick={() => void profileQuery.refetch()}
            className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#20D99B]/60 px-5 text-sm font-semibold text-[#8EF2C5] hover:bg-[#20D99B]/[0.06]"
          >
            <RefreshCw size={15} />
            Try again
          </button>

          <button
            type="button"
            onClick={handleBack}
            className="mt-4 block w-full text-sm text-[#91AA9B] hover:text-white"
          >
            Go back
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full bg-[#03140F] pb-28 text-white lg:pb-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-0 -z-0 h-96 w-96 rounded-full bg-[#00D995]/[0.035] blur-[140px]"
      />

      <div className="relative mx-auto w-full max-w-none px-4 pt-4 sm:px-6 lg:px-10 lg:pt-7 2xl:px-14">
        {/* Navigation */}
        <header className="mb-6 flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Return to previous page"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#176044] bg-[#061E17] text-[#B5D6C3] transition hover:border-[#20D99B] hover:text-[#20D99B]"
            >
              <ArrowLeft size={19} />
            </button>

            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#20D99B]">
                Provia professionals
              </p>

              <h1 className="mt-0.5 truncate text-[16px] font-semibold text-[#EDF7F0]">
                Professional profile
              </h1>
            </div>
          </div>

          <span className="hidden rounded-full border border-[#174735] px-3 py-2 text-[10px] text-[#91AA9B] sm:inline-flex">
            Public profile
          </span>
        </header>

        {/* Main profile and booking layout */}
        <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px] 2xl:grid-cols-[minmax(0,1fr)_340px] 2xl:gap-8">
          {/* Profile content */}
          <div className="min-w-0 space-y-5">
            <ProviderGallery
              media={portfolio}
              isLoading={portfolioQuery.isLoading}
            />

            {portfolioQuery.isError && (
              <p className="rounded-xl border border-amber-400/20 bg-amber-400/[0.05] px-4 py-3 text-xs text-amber-200">
                Portfolio photos are temporarily unavailable.
              </p>
            )}

            <section className="rounded-[26px] border border-[#174735] bg-[#061E17] p-5 sm:p-7">
              <ProviderHeader provider={provider} location={location} />

              <div className="mt-5 border-t border-white/[0.06] pt-5">
                <ProviderStats provider={provider} />
              </div>
            </section>

            <section
              id="provider-profile-content"
              className="scroll-mt-6 overflow-hidden rounded-[26px] border border-[#174735] bg-[#061E17]"
            >
              <ProviderTabs activeTab={activeTab} onTabChange={setActiveTab} />

              {activeTab === "overview" && (
                <ProviderOverview
                  provider={provider}
                  location={location}
                  services={services}
                />
              )}

              {activeTab === "services" && (
                <>
                  <ProviderServices
                    services={services}
                    isLoading={servicesQuery.isLoading}
                    onBookService={handleBookService}
                  />

                  {servicesQuery.isError && (
                    <div className="m-5 rounded-xl border border-amber-400/20 bg-amber-400/[0.05] p-4 text-sm text-amber-200">
                      We couldn't load this provider's services.
                      <button
                        type="button"
                        onClick={() => void servicesQuery.refetch()}
                        className="ml-2 underline"
                      >
                        Retry
                      </button>
                    </div>
                  )}
                </>
              )}

              {activeTab === "portfolio" && (
                <ProviderPortfolio
                  media={portfolio}
                  isLoading={portfolioQuery.isLoading}
                />
              )}

              {activeTab === "reviews" && (
                <>
                  <ProviderReviews
                    reviews={reviews}
                    averageRating={provider.averageRating}
                    totalRatings={provider.ratingCount}
                    isLoading={ratingsQuery.isLoading}
                  />

                  {ratingsQuery.isError && (
                    <p className="m-5 rounded-xl border border-amber-400/20 p-4 text-sm text-amber-200">
                      Reviews are temporarily unavailable.
                      <button
                        type="button"
                        onClick={() => void ratingsQuery.refetch()}
                        className="ml-2 underline"
                      >
                        Retry
                      </button>
                    </p>
                  )}
                </>
              )}
            </section>
          </div>

          {/* Desktop booking panel */}
          <aside className="hidden min-w-0 lg:block lg:sticky lg:top-8">
            <div className="rounded-[26px] border border-[#174735] bg-[#061E17] p-5 2xl:p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#087D5A]/50 bg-[#08291E] text-[#20D99B]">
                <CalendarDays size={21} />
              </div>

              <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#20D99B]">
                Start your booking
              </p>

              <h2 className="mt-2 text-xl font-bold leading-snug text-[#EDF7F0]">
                Book this professional
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#91AA9B]">
                Choose a service and tell this professional what you need.
              </p>

              <div className="mt-5 rounded-xl border border-[#174735] bg-[#041A13] p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-[#91AA9B]">
                    Available services
                  </span>

                  <BriefcaseBusiness size={17} className="text-[#20D99B]" />
                </div>

                <p className="mt-2 text-2xl font-bold text-[#EDF7F0]">
                  {servicesQuery.isLoading ? "—" : activeServices.length}
                </p>

                <p className="mt-1 text-[10px] text-[#78998A]">
                  Active services offered
                </p>
              </div>

              <button
                type="button"
                disabled={
                  servicesQuery.isLoading || activeServices.length === 0
                }
                onClick={handleExploreServices}
                className="mt-5 flex w-full items-center justify-between gap-3 rounded-xl border border-[#20D99B]/70 bg-transparent px-4 py-3.5 text-sm font-semibold text-[#8EF2C5] transition hover:border-[#20D99B] hover:bg-[#20D99B]/[0.06] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Explore services
                <ChevronRight size={17} />
              </button>

              {servicesQuery.isError && (
                <p className="mt-3 text-[11px] text-amber-200">
                  Services could not be loaded.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile booking action */}
      <div className="lg:hidden">
        <ProviderBookingBar
          onBook={handleExploreServices}
          disabled={servicesQuery.isLoading || activeServices.length === 0}
        />
      </div>
    </main>
  );
}
