
import VirtualOfficeTemplate from "@/features/Dashboard/Admin/Virtual/templates/VirtualOfficeTemplate";
import { getCurrentUser } from "@/services/session";

export default async function AdminVirtualOfficePage() {
  const user = await getCurrentUser();

  return <VirtualOfficeTemplate workspace={user.workspace} canInvite />;
}
