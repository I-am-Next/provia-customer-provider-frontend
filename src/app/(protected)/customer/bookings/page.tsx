import CustomerBookings from "@/features/customer-bookings/customer-bookings";

interface CustomerBookingsPageProps {
  searchParams: Promise<{
    filter?: string;
  }>;
}

export default async function CustomerBookingsPage({
  searchParams,
}: CustomerBookingsPageProps) {
  const params = await searchParams;

  return (
    <CustomerBookings
      initialFilter={params.filter}
    />
  );
}