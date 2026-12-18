import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getCurrentUser } from "@/services/session";
import DashboardTemplate from "@/features/Dashboard/Admin/AdminHome/templates/DashboardTemplate";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();

  if (user.role !== "admin") redirect("/sign-in");

  return <DashboardTemplate user={user}>{children}</DashboardTemplate>;
}
