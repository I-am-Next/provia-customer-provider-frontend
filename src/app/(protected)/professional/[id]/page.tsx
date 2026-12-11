import ProviderDetailsView from "@/features/provider-details/components/provider-details-view";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProviderDetailsPage({ params }: Props) {
  const { id } = await params;

  return <ProviderDetailsView providerProfileId={id} />;
}
