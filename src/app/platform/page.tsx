import { redirect } from "next/navigation";
import { getServerUser } from "@/services/session";
import PendingOrganizations from "@/features/Dashboard/Admin/Platform/organisms/PendingOrganizations";
import { getSeoMetadata } from "@/core/seo/getSeoMetadata";

export const metadata = getSeoMetadata({
  title: "Platform · Cirvo",
});
export default async function PlatformPage() {
  const user = await getServerUser();

  if (!user) redirect("/sign-in");
  if (!user.isPlatformAdmin) redirect("/");

  return <PendingOrganizations user={user} />;
}
