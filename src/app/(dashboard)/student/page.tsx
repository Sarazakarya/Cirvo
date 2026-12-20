import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import StudentHomeTemplate from "@/features/Dashboard/Student/Overview/templates/StudentHomeTemplate";
import { getCurrentUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Overview · Cirvo",
});

export default async function StudentHomePage() {
  const user = await getCurrentUser("student");

  return <StudentHomeTemplate name={user.name.split(" ")[0]} />;
}
