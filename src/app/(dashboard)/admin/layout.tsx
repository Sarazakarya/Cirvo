import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import DashboardTemplate from "@/features/Dashboard/Admin/AdminHome/templates/DashboardTemplate";
import { getServerUser } from "@/services/session";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getServerUser();

  if (!user || user.role !== "admin") {
    redirect("/sign-in");
  }

  return (
    <DashboardTemplate user={{ ...user, role: "admin" as const }}>
      {children}
    </DashboardTemplate>
  );
}
