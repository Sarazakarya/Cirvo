import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import MessagesTemplate from "@/features/Dashboard/Admin/messagePage/templates/MessagesTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Message · Cirvo",
});

export default async function AdminMessagesPage() {
  const user = await getServerUser();
  if (!user?.organizationId || !user.membershipId) return null;

  return (
    <MessagesTemplate orgId={user.organizationId} myId={user.membershipId} />
  );
}
