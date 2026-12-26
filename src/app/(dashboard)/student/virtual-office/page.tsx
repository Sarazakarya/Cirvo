import { redirect } from "next/navigation";
import VirtualOfficeTemplate from "@/features/Dashboard/Admin/Virtual/templates/VirtualOfficeTemplate";
import { getServerUser } from "@/services/session";


export default async function StudentVirtualOfficePage() {
  const user = await getServerUser();

  if (!user?.organizationId) redirect("/sign-in");

  return (
    <VirtualOfficeTemplate
      orgId={user.organizationId}
      workspace={user.workspace}
      canInvite={false}
    />
  );
}
