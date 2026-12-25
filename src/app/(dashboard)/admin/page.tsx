import { redirect } from "next/navigation";
import AdminOverviewTemplate from "@/features/Dashboard/Admin/AdminHome/templates/AdminOverviewTemplate";
import { getServerUser } from "@/services/session";

export default async function AdminOverviewPage() {
  const user = await getServerUser();

  if (!user) redirect("/sign-in");

  return <AdminOverviewTemplate userName={user.name} />;
}
