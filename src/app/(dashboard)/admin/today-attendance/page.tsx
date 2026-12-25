import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import TodayAttendanceTemplate from "@/features/Dashboard/Admin/attendancePage/templates/TodayAttendanceTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "attendance · Cirvo",
});

export default async function AdminTodayAttendancePage() {
  const user = await getServerUser();
  if (!user?.organizationId) return null;

  return <TodayAttendanceTemplate orgId={user.organizationId} />;
}
