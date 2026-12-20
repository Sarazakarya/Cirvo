import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import StudentAttendanceReviewTemplate from "@/features/Dashboard/Student/attendance/templates/StudentAttendanceReviewTemplate";

import { getCurrentUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "My Attendance · Cirvo",
});

export default async function StudentMyAttendancePage() {
  await getCurrentUser("student");

  return <StudentAttendanceReviewTemplate />;
}
