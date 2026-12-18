import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import AuditLogTemplate from "@/features/Dashboard/(Admin)/audio/templates/AuditLogTemplate";

export const metadata = getSeoMetadata({
  title: "AuditLog · Cirvo",
});
export default function AdminAudioPage() {
  return <AuditLogTemplate />;
}
