import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import MySessionsTemplate from "@/features/Dashboard/Mentor/mysession/templetes/MySessionsTemplate";
import { getCurrentUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "My sessions · Cirvo",
});

export default async function MentorMySessionsPage() {
  const user = await getCurrentUser("mentor");

  return <MySessionsTemplate mentorName={user.name} />;
}
