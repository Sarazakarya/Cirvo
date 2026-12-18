import MentorHomeTemplate from "@/features/Dashboard/Mentor/Home/templates/MentorHomeTemplate";
import { getCurrentUser } from "@/services/session";

export default async function MentorHomePage() {
  const user = await getCurrentUser("mentor");

  return <MentorHomeTemplate name={user.name.split(" ")[0]} />;
}
