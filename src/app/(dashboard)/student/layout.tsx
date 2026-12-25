import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";

import DashboardTemplate from "@/features/Dashboard/Admin/AdminHome/templates/DashboardTemplate";
import DashboardLoading from "@/core/ui-states/Loading";
import { getServerUser } from "@/services/session";

type Params = Promise<{ locale?: string }>;

async function StudentGuard({
  children,
  params,
}: {
  children: ReactNode;
  params?: Params;
}) {
  const user = await getServerUser();
  const locale = (await params)?.locale;
  const localePrefix = locale ? `/${locale}` : "";

  if (!user || user.role !== "student") {
    redirect(`${localePrefix}/sign-in`);
  }

  return (
    <DashboardTemplate
      user={{ ...user, role: "student" as const }}
      role="student"
    >
      {children}
    </DashboardTemplate>
  );
}

export default function StudentLayout({
  children,
  params,
}: {
  children: ReactNode;
  params?: Params;
}) {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <StudentGuard params={params}>{children}</StudentGuard>
    </Suspense>
  );
}
