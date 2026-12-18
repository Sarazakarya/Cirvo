import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import MembersPage from "@/features/Dashboard/(Admin)/members/organisms/MembersPage";

export const metadata = getSeoMetadata({
  title: "Members · Cirvo",
});
export default function AdminMembersPage() {
  return <MembersPage />;
}
