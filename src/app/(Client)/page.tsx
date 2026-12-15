import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import HomeTemplate from "@/features/Home/HomePage/templates/HomeTemplate";

export const metadata = getSeoMetadata({
  title: "Home · Cirvo",
});

const page = () => {
  return <HomeTemplate />;
};

export default page;
