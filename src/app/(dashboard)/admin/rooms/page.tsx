import RoomsTemplate from "@/features/Dashboard/Admin/rooms/templates/RoomsTemplate";
import { getServerUser } from "@/services/session";

export default async function AdminSRoomsPage() {
  const user = await getServerUser();
  if (!user?.organizationId) return null;

  return <RoomsTemplate orgId={user.organizationId} />;
}
