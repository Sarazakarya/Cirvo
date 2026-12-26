import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import RecordingsTemplate from "@/features/Dashboard/Admin/recording/organisms/RecordingsTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Recordings · Cirvo",
});

export default async function AdminRecordingsPage() {
  const user = await getServerUser();
  if (!user?.organizationId) return null;

  return <RecordingsTemplate orgId={user.organizationId} isAdmin />;
}
