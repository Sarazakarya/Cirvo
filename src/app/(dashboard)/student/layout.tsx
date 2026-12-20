import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getCurrentUser } from "@/services/session";
import DashboardTemplate from "@/features/Dashboard/Admin/AdminHome/templates/DashboardTemplate";

export default async function StudentLayout({
  children,
  params,
}: {
  children: ReactNode;
  params?: Promise<{ locale?: string }>;
}) {
  const user = await getCurrentUser("student");
  const resolvedParams = params ? await params : undefined;
  const localePrefix = resolvedParams?.locale
    ? `/${resolvedParams.locale}`
    : "";

  if (user.role !== "student") {
    redirect(`${localePrefix}/sign-in`);
  }

  return (
    <DashboardTemplate user={user} role="student">
      {children}
    </DashboardTemplate>
  );
}
