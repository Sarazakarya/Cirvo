import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import ReportsPage from "@/features/Dashboard/(Admin)/Reports/organisms/ReportsPage";

export const metadata = getSeoMetadata({
  title: "Reports · Cirvo",
});
export default async function AdminSreportssPage() {
  return <ReportsPage />;
}
