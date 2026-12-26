import AccountPreferences from "@/features/Dashboard/Student/prefrence/organisms/AccountPreferences";
import { getServerUser } from "@/services/session";
import { redirect } from "next/navigation";

export default async function AccountPage() {
  const user = await getServerUser();

  if (!user?.organizationId) redirect("/sign-in");

  return <AccountPreferences orgId={user.organizationId} />;
}
