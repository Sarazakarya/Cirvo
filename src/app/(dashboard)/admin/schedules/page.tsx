import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import SchedulesTemplate from "@/features/Dashboard/(Admin)/Schedules/templates/SchedulesTemplate";
import { getCurrentUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Reports · Cirvo",
});
export default async function AdminSchedulesPage() {
  const user = await getCurrentUser();

  return <SchedulesTemplate timezone={user.timezone} />;
}
