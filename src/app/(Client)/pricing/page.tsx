import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import PricingSection from "@/features/Home/PricingPage/organisms/PricingSection";

export const metadata = getSeoMetadata({
  title: "Pricing · Cirvo",
});
const page = () => {
  return <PricingSection />;
};

export default page;
