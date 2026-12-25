import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import DashboardTemplate from "@/features/Dashboard/Admin/AdminHome/templates/DashboardTemplate";
import { getServerUser } from "@/services/session";
import DashboardLoading from "@/core/ui-states/Loading";

type Params = Promise<{ locale?: string }>;

async function MentorGuard({
  children,
  params,
}: {
  children: ReactNode;
  params?: Params;
}) {
  const user = await getServerUser();
  const locale = (await params)?.locale;
  const localePrefix = locale ? `/${locale}` : "";

  if (!user || user.role !== "mentor") {
    redirect(`${localePrefix}/sign-in`);
  }

  return (
    <DashboardTemplate
      user={{ ...user, role: "mentor" as const }}
      role="mentor"
    >
      {children}
    </DashboardTemplate>
  );
}

export default function MentorLayout({
  children,
  params,
}: {
  children: ReactNode;
  params?: Params;
}) {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <MentorGuard params={params}>{children}</MentorGuard>
    </Suspense>
  );
}
