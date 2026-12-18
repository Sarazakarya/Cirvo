import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import RoomsTemplate from "@/features/Dashboard/(Admin)/rooms/templates/RoomsTemplate";

export const metadata = getSeoMetadata({
  title: "Rooms · Cirvo",
});
export default async function AdminSRoomsPage() {
  return <RoomsTemplate />;
}
