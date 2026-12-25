import MessagesTemplate from "@/features/Dashboard/Admin/messagePage/templates/MessagesTemplate";
import { getServerUser } from "@/services/session";

export default async function AdminMessagesPage() {
  const user = await getServerUser();
  if (!user?.organizationId) return null;

  return <MessagesTemplate orgId={user.organizationId} />;
}
