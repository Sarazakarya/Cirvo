import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import MentorAttendanceTemplate from "@/features/Dashboard/Mentor/my-attendance/templates/MentorAttendanceTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "My Attendance · Cirvo",
});

export default async function MentorMyAttendancePage() {
  const user = await getServerUser();
  if (!user?.organizationId) return null;
  return <MentorAttendanceTemplate orgId={user.organizationId} />;
}
