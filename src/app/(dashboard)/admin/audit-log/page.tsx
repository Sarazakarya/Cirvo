import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import AuditLogTemplate from "@/features/Dashboard/Admin/audio/templates/AuditLogTemplate";
import { getServerUser } from "@/services/session";


export const metadata = getSeoMetadata({
  title: "AuditLog · Cirvo",
});

export default async function AdminAudioPage() {
  const user = await getServerUser();
  if (!user?.organizationId) return null;

  return <AuditLogTemplate orgId={user.organizationId} />;
}
