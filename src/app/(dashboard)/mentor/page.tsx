import { redirect } from "next/navigation";
import MentorHomeTemplate from "@/features/Dashboard/Mentor/Home/templates/MentorHomeTemplate";
import { getServerUser } from "@/services/session";

export default async function MentorHomePage() {
  const user = await getServerUser();

  if (!user) redirect("/sign-in");

  return <MentorHomeTemplate name={user.name.split(" ")[0]} />;
}
