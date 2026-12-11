import { Suspense } from "react";
import { LoaderCircle } from "lucide-react";
import BookingPageClient from "@/features/booking/components/booking-page-client";

type Props = {
  searchParams: Promise<{
    providerProfileId?: string;
    providerServiceId?: string;
  }>;
};

export default async function NewBookingPage({ searchParams }: Props) {
  const params = await searchParams;
  const providerProfileId = params.providerProfileId ?? "";
  const providerServiceId = params.providerServiceId ?? "";

  if (!providerProfileId || !providerServiceId) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#082C25] px-5">
        <div className="max-w-sm text-center">
          <h1 className="text-xl font-bold text-white">
            Choose a service first
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Return to a provider's profile and select the service you want to
            book.
          </p>
        </div>
      </main>
    );
  }

  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#082C25]">
          <LoaderCircle className="animate-spin text-emerald-300" size={24} />
        </main>
      }
    >
      <BookingPageClient
        providerProfileId={providerProfileId}
        providerServiceId={providerServiceId}
      />
    </Suspense>
  );
}
