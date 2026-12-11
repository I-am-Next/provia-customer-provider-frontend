"use client";

import { FadeIn } from "@/components/ui/animated";

import { BookingSummary } from "./components/booking-summary";
import { Categories } from "./components/categories";
import { DashboardHeader } from "./components/dashboard-header";
import { RecommendedProviders } from "./components/recommended-providers";
import { SearchBar } from "./components/search-bar";
import { RecentBookings } from "./components/recent-bookings";
import { useCustomerHomeBookings } from "./hooks/use-customer-home-bookings";

export default function Home() {
  const { recentBookings, upcomingBookings, summary, loading, error } =
    useCustomerHomeBookings();

  return (
    <main className="relative isolate min-h-full w-full overflow-hidden bg-transparent">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-64 left-[25%] -z-10 h-[520px] w-[520px] rounded-full bg-[#00E5A0]/[0.065] blur-[170px]"
      />

      <div className="mx-auto w-full max-w-[1680px] px-4 pb-12 pt-5 sm:px-6 lg:px-10 lg:pb-16 lg:pt-8 xl:px-14 2xl:px-16">
        <div className="space-y-7 lg:space-y-9">
          <FadeIn>
            <DashboardHeader />
          </FadeIn>

          <FadeIn delay={0.04}>
            <div className="w-full max-w-[900px]">
              <SearchBar />
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <Categories />
          </FadeIn>

          <div className="grid grid-cols-1 items-start gap-7 xl:grid-cols-[minmax(0,1.08fr)_minmax(420px,0.92fr)] xl:gap-9">
            <div className="min-w-0 space-y-7">
              {!loading && !error && summary && (
                <FadeIn delay={0.12}>
                  <BookingSummary summary={summary} />
                </FadeIn>
              )}

              <FadeIn delay={0.16}>
                <RecentBookings
                  bookings={recentBookings}
                  upcomingBooking={upcomingBookings[0] ?? null}
                  loading={loading}
                  error={error}
                />
              </FadeIn>
            </div>

            <FadeIn delay={0.2}>
              <RecommendedProviders />
            </FadeIn>
          </div>
        </div>
      </div>
    </main>
  );
}
