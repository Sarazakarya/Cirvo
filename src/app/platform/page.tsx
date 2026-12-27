import { redirect } from "next/navigation";
;
import { getServerUser } from "@/services/session";
import PendingOrganizations from "@/features/Dashboard/Admin/Platform/organisms/PendingOrganizations";

export default async function PlatformPage() {
  const user = await getServerUser();
  if (!user) redirect("/sign-in");
  if (!user.isPlatformAdmin) redirect("/");

  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <PendingOrganizations />
    </main>
  );
}
