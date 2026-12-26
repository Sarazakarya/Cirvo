import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import AccountPreferences from "@/features/Dashboard/Admin/preferences/organisms/AccountPrefernce";
import { getServerUser } from "@/services/session";
import { redirect } from "next/navigation";

export const metadata = getSeoMetadata({
  title: "Account · Cirvo",
});
export default async function AccountPage() {
  const user = await getServerUser();

  if (!user?.organizationId) redirect("/sign-in");

  return <AccountPreferences orgId={user.organizationId} />;
}
