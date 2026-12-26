import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import PlanBillingTemplate from "@/features/Dashboard/Admin/billing/templates/PlanBillingTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "billing · Cirvo",
});

export default async function AdminBillingPage() {
  const user = await getServerUser();
  if (!user?.organizationId) return null;

  return <PlanBillingTemplate orgId={user.organizationId} />;
}
