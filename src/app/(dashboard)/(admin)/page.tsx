import AdminOverviewTemplate from "@/features/Dashboard/Admin/AdminHome/templates/AdminOverviewTemplate";
import { getCurrentUser } from "@/services/session";

export default async function AdminOverviewPage() {
  const user = await getCurrentUser();

  return <AdminOverviewTemplate userName={user.name} />;
}
