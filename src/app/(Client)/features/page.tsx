import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import FeaturesTemplate from "@/features/Home/FaeturesPage/templates/FeaturesTemplate";

export const metadata = getSeoMetadata({
  title: "Features · Cirvo",
});

export default function FeaturesPage() {
  return <FeaturesTemplate />;
}
