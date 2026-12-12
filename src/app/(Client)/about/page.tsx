import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import AboutTemplate from "@/features/Home/AboutPage/templates/AboutTemplate";
export const metadata = getSeoMetadata({
  title: "About · Cirvo",
});
const page = () => {
  return <AboutTemplate/>
};

export default page;
