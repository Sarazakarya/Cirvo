import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getCurrentUser } from "@/services/session";
import DashboardTemplate from "@/features/Dashboard/Admin/AdminHome/templates/DashboardTemplate";

export default async function MentorLayout({
  children,
  params,
}: {
  children: ReactNode;
  params?: Promise<{ locale?: string }>;
}) {
  const user = await getCurrentUser("mentor");
  const resolvedParams = params ? await params : undefined;
  const localePrefix = resolvedParams?.locale
    ? `/${resolvedParams.locale}`
    : "";

  if (user.role !== "mentor") {
    redirect(`${localePrefix}/sign-in`);
  }

  return (
    <DashboardTemplate user={user} role="mentor">
      {children}
    </DashboardTemplate>
  );
}
