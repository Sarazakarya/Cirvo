import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import StudentsAttendanceTemplate from "@/features/Dashboard/Mentor/student-attendance/templates/StudentsAttendanceTemplate";
import { getCurrentUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Students' Attendance · Cirvo",
});

export default async function MentorStudentsAttendancePage() {
  await getCurrentUser("mentor");

  return <StudentsAttendanceTemplate />;
}
