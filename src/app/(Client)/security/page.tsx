import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import SecurityPage from "@/features/Home/SecurityPage/organisms/SecurityPage";

export const metadata = getSeoMetadata({
  title: "Security · Cirvo",
});
const page = () => {
  return <SecurityPage />;
};

export default page;
