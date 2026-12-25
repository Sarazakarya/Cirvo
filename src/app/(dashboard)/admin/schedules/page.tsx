import { redirect } from "next/navigation";
import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import SchedulesTemplate from "@/features/Dashboard/Admin/Schedules/templates/SchedulesTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Schedules · Cirvo",
});

export default async function AdminSchedulesPage() {
  const user = await getServerUser();

  if (!user) {
    redirect("/login");
  }

  if (!user.organizationId) {
    return (
      <div className="p-6 text-sm text-muted-foreground">
        No active organization found for this account.
      </div>
    );
  }

  return (
    <SchedulesTemplate
      timezone={user.timezone ?? "UTC"}
      orgId={user.organizationId}
    />
  );
}
