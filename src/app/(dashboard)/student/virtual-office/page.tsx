import { redirect } from "next/navigation";
import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import VirtualOfficeTemplate from "@/features/Dashboard/Admin/Virtual/templates/VirtualOfficeTemplate";
import { getServerUser } from "@/services/session";

export const metadata = getSeoMetadata({
  title: "Virtual · Cirvo",
});

export default async function AdminVirtualOfficePage() {
  const user = await getServerUser();

  if (!user || user.role !== "admin") {
    redirect("/sign-in");
  }

  return (
    <VirtualOfficeTemplate
      orgId={user.organizationId!}
      workspace={user.workspace}
      canInvite
    />
  );
}
