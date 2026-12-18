import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import RecordingsTemplate from "@/features/Dashboard/(Admin)/recording/organisms/RecordingsTemplate";

export const metadata = getSeoMetadata({
  title: "Recordings · Cirvo",
});
export default function AdminRecordingsPage() {
  return <RecordingsTemplate />;
}
