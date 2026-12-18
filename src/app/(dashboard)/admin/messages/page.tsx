import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import MessagesTemplate from "@/features/Dashboard/(Admin)/messagePage/templates/MessagesTemplate";

export const metadata = getSeoMetadata({
  title: "Message · Cirvo",
});
export default function AdminMessagesPage() {
  return <MessagesTemplate />;
}
