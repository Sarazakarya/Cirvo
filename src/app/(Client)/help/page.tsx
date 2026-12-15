import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import HelpTemplate from "@/features/Home/HelpPage/templates/HelpTemplate";

export const metadata = getSeoMetadata({
  title: "Help · Cirvo",
});
const page = () => {
  return <HelpTemplate/>
};

export default page;
