import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import StudentsTemplate from "@/features/Dashboard/Admin/Students/templates/StudentsTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Students · Cirvo",
});

const StudentsPage = async () => {
  const user = await getServerUser();
  if (!user?.organizationId) return null;

  return <StudentsTemplate orgId={user.organizationId} />;
};

export default StudentsPage;
