import ReportsPage from "@/features/Dashboard/Admin/Reports/organisms/ReportsPage";
import { getServerUser } from "@/services/session";

export default async function AdminReportsPage() {
  const user = await getServerUser();
  if (!user?.organizationId) return null;

  return <ReportsPage orgId={user.organizationId} />;
}
