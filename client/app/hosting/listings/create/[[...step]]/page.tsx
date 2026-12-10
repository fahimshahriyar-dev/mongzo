import CreateListingFlow from "@/app/client_dashboard/hosting/create/CreateListingFlow";

type Params = { step?: string[] };

const Page = async ({ params }: { params: Promise<Params> }) => {
  const { step } = await params;
  return <CreateListingFlow initialSlug={step?.[0]} />;
};

export default Page;
