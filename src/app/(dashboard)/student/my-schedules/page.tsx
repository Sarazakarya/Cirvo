import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import StudentScheduleTemplate from "@/features/Dashboard/Student/my-schedules/templates/StudentScheduleTemplate";
import { getCurrentUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "My Schedule · Cirvo",
});

export default async function StudentMySchedulesPage() {
  await getCurrentUser("student");

  return <StudentScheduleTemplate />;
}
