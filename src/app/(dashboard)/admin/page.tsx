
import AdminOverviewTemplate from "@/features/Dashboard/Admin/templates/AdminOverviewTemplate";
import { getCurrentUser } from "@/services/session";

export default async function AdminOverviewPage() {
  const user = await getCurrentUser();

  return <AdminOverviewTemplate userName={user.name} />;
}
