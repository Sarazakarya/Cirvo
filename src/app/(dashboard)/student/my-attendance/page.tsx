import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import StudentAttendanceReviewTemplate from "@/features/Dashboard/Student/attendance/templates/StudentAttendanceReviewTemplate";

export const metadata = getSeoMetadata({
  title: "My Attendance · Cirvo",
});

export default async function StudentMyAttendancePage() {
  return <StudentAttendanceReviewTemplate />;
}
