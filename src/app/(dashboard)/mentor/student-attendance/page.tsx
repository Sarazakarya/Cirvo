import { redirect } from "next/navigation";
import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import StudentsAttendanceTemplate from "@/features/Dashboard/Mentor/student-attendance/templates/StudentsAttendanceTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Students' Attendance · Cirvo",
});

export default async function MentorStudentsAttendancePage() {
  const user = await getServerUser();

  if (!user || user.role !== "mentor") {
    redirect("/sign-in");
  }

  return <StudentsAttendanceTemplate />;
}
