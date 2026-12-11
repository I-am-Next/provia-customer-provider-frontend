"use client";

import Link from "next/link";
import { AlertCircle, ArrowLeft, LoaderCircle } from "lucide-react";

import { useProviderDetails } from "@/features/provider-details/hooks/use-provider-details";
import { useProviderServices } from "@/features/provider-details/hooks/use-provider-services";
import BookingWizard from "./booking-wizard";

type Props = {
  providerProfileId: string;
  providerServiceId: string;
};

export default function BookingPageClient({
  providerProfileId,
  providerServiceId,
}: Props) {
  const providerQuery = useProviderDetails(providerProfileId);
  const servicesQuery = useProviderServices(providerProfileId);

  if (providerQuery.isLoading || servicesQuery.isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#082C25]">
        <div className="flex items-center gap-3 text-emerald-200">
          <LoaderCircle size={22} className="animate-spin" />
          <span className="text-sm">Loading booking details...</span>
        </div>
      </main>
    );
  }

  if (
    providerQuery.isError ||
    servicesQuery.isError ||
    !providerQuery.data ||
    !servicesQuery.data
  ) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#082C25] px-5">
        <div className="max-w-sm rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center">
          <AlertCircle className="mx-auto text-red-300" size={30} />
          <h1 className="mt-4 text-lg font-bold text-white">
            Unable to load booking details
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            We couldn't retrieve the provider or service information.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300"
          >
            <ArrowLeft size={16} />
            Return home
          </Link>
        </div>
      </main>
    );
  }

  const provider = providerQuery.data;
  const service = servicesQuery.data.find(
    (item) => item.id === providerServiceId && item.active,
  );

  if (!service || service.providerProfileId !== providerProfileId) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#082C25] px-5">
        <div className="max-w-sm rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center">
          <h1 className="text-lg font-bold text-white">Service unavailable</h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            This service may have been removed or is no longer accepting
            bookings.
          </p>
          <Link
            href={`/professional/${providerProfileId}`}
            className="mt-5 inline-block text-sm font-semibold text-emerald-300"
          >
            Return to provider
          </Link>
        </div>
      </main>
    );
  }

  const providerName =
    provider.displayName ||
    provider.businessName ||
    [provider.firstName, provider.lastName].filter(Boolean).join(" ") ||
    "Professional provider";

  return (
    <BookingWizard
      providerProfileId={providerProfileId}
      providerName={providerName}
      providerCategory={provider.category}
      providerVerified={provider.verified}
      service={service}
    />
  );
}
