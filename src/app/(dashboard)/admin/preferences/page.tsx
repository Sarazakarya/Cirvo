import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import PreferencesTemplate from "@/features/Dashboard/Admin/preferences/templates/PreferencesTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "preferences · Cirvo",
});

export default async function AdminpreferencesPage() {
  const user = await getServerUser();
  if (!user?.organizationId) return null;

  return <PreferencesTemplate orgId={user.organizationId} />;
}
