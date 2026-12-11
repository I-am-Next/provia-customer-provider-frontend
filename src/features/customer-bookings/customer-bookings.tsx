"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import CustomerBookingsHeader from "./components/customer-bookings-header";
import CustomerBookingStats from "./components/customer-booking-stats";
import CustomerBookingFilters, {
  type CustomerBookingFilter,
} from "./components/customer-booking-filters";
import CustomerBookingsContent from "./components/customer-bookings-content";

import { useCustomerBookingSummary } from "./hooks/use-customer-booking-summary";

interface CustomerBookingsProps {
  initialFilter?: string;
}

function normalizeFilter(filter?: string | null): CustomerBookingFilter {
  switch (filter) {
    case "awaiting-quote":
      return "Awaiting Quote";
    case "quoted":
      return "Quoted";
    case "in-progress":
      return "In Progress";
    case "completed":
      return "Completed";
    case "cancelled":
      return "Cancelled";
    default:
      return "All";
  }
}

function filterToQuery(filter: CustomerBookingFilter): string {
  switch (filter) {
    case "Awaiting Quote":
      return "awaiting-quote";
    case "Quoted":
      return "quoted";
    case "In Progress":
      return "in-progress";
    case "Completed":
      return "completed";
    case "Cancelled":
      return "cancelled";
    default:
      return "all";
  }
}

export default function CustomerBookings({
  initialFilter,
}: CustomerBookingsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const bookingId = searchParams.get("bookingId");
  const queryFilter = searchParams.get("filter");

  const [filter, setFilter] = useState<CustomerBookingFilter>(
    normalizeFilter(initialFilter ?? queryFilter),
  );

  const { summary, loading: summaryLoading } = useCustomerBookingSummary();

  useEffect(() => {
    if (bookingId) {
      router.replace(`/booking/${encodeURIComponent(bookingId)}`);
    }
  }, [bookingId, router]);

  useEffect(() => {
    setFilter(normalizeFilter(initialFilter ?? queryFilter));
  }, [initialFilter, queryFilter]);

  function handleFilterChange(nextFilter: CustomerBookingFilter) {
    setFilter(nextFilter);

    const query = filterToQuery(nextFilter);

    if (query === "all") {
      router.push("/customer/bookings");
      return;
    }

    router.push(`/customer/bookings?filter=${query}`);
  }

  return (
    <main className="min-h-full w-full bg-transparent px-4 pb-8 pt-6 font-[var(--font-outfit)] sm:px-6 sm:pt-8 lg:px-10 lg:pt-10 xl:px-14 2xl:px-16">
      <div className="mx-auto w-full max-w-[1680px] space-y-6 lg:space-y-8">
        <CustomerBookingsHeader />

        <CustomerBookingStats summary={summary} loading={summaryLoading} />

        <div className="grid min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_280px] xl:gap-8">
          <div className="order-2 min-w-0 xl:order-1">
            <CustomerBookingsContent filter={filter} />
          </div>

          <aside className="order-1 min-w-0 xl:order-2">
            <div className="xl:sticky xl:top-28">
              <CustomerBookingFilters
                active={filter}
                onChange={handleFilterChange}
              />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
