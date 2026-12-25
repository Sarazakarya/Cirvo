import { redirect } from "next/navigation";
import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import StudentScheduleTemplate from "@/features/Dashboard/Student/my-schedules/templates/StudentScheduleTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "My Schedule · Cirvo",
});

export default async function StudentMySchedulesPage() {
  const user = await getServerUser();

  if (!user || user.role !== "student") {
    redirect("/sign-in");
  }

  return <StudentScheduleTemplate />;
}
