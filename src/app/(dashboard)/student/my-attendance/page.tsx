import { redirect } from "next/navigation";
import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import StudentAttendanceReviewTemplate from "@/features/Dashboard/Student/attendance/templates/StudentAttendanceReviewTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "My Attendance · Cirvo",
});

export default async function StudentMyAttendancePage() {
  const user = await getServerUser();

  if (!user || user.role !== "student") {
    redirect("/sign-in");
  }

  return <StudentAttendanceReviewTemplate />;
}
