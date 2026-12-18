import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import PlanBillingTemplate from "@/features/Dashboard/(Admin)/billing/templates/PlanBillingTemplate";

export const metadata = getSeoMetadata({
  title: "billing · Cirvo",
});

export default function AdminBillingPage() {
  return <PlanBillingTemplate />;
}
