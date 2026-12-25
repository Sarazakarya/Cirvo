import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import MembersPage from "@/features/Dashboard/Admin/members/organisms/MembersPage";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Members · Cirvo",
});

export default async function AdminMembersPage() {
  const user = await getServerUser();
  if (!user?.organizationId) return null;

  return <MembersPage orgId={user.organizationId} />;
}
