"use client";

import { useParams } from "next/navigation";
import ProviderJobDetailPage from "@/features/provider-jobs/components/provider-job-detail-page";

export default function ProviderJobPage() {
  const params = useParams<{ id: string }>();
  const bookingId = params.id;

  if (!bookingId) {
    return (
      <main className="min-h-screen bg-[#061711] px-4 py-10 text-[#EAF2EC]">
        <p className="text-sm text-[#A5BDAA]">Booking ID is missing.</p>
      </main>
    );
  }

  return <ProviderJobDetailPage bookingId={bookingId} />;
}
