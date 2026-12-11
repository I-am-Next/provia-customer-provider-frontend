import BookingDetailClient from "@/features/customer-bookings/components/booking-detail-client";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function BookingPage({ params }: Props) {
  const { id } = await params;

  return <BookingDetailClient bookingId={id} />;
}
