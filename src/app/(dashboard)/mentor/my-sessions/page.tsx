import { redirect } from "next/navigation";
import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import MySessionsTemplate from "@/features/Dashboard/Mentor/mysession/templetes/MySessionsTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "My sessions · Cirvo",
});

export default async function MentorMySessionsPage() {
  const user = await getServerUser();

  if (!user || user.role !== "mentor") {
    redirect("/sign-in");
  }

  return <MySessionsTemplate mentorName={user.name} />;
}
