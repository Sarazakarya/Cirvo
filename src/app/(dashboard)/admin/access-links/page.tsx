import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import AccessLinksTemplate from "@/features/Dashboard/Admin/AccessLinks/templates/AccessLinksTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Access Link · Cirvo",
});

const AccessLinksPage = async () => {
  const user = await getServerUser();
  if (!user?.organizationId) return null;
  return <AccessLinksTemplate orgId={user.organizationId} />;
};

export default AccessLinksPage;
