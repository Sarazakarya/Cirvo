import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import MentorPreferencesTemplate from "@/features/Dashboard/Mentor/preferences/templates/MentorPreferencesTemplate";

import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Preferences · Cirvo",
});

export default async function MentorPreferencesPage() {
  const user = await getServerUser();
  if (!user?.organizationId || user.role !== "mentor") return null;

  return <MentorPreferencesTemplate orgId={user.organizationId} />;
}
