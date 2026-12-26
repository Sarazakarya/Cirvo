import { redirect } from "next/navigation";
import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import StudentHomeTemplate from "@/features/Dashboard/Student/Overview/templates/StudentHomeTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Overview · Cirvo",
});

export default async function StudentHomePage() {
  const user = await getServerUser();

  if (!user) redirect("/sign-in");
  if (!user.organizationId) return null;

  return (
    <StudentHomeTemplate
      name={user.name.split(" ")[0]}
      orgId={user.organizationId}
    />
  );
}
