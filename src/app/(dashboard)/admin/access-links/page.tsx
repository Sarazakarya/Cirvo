import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import AccessLinksTemplate from "@/features/Dashboard/(Admin)/AccessLinks/templates/AccessLinksTemplate";

export const metadata = getSeoMetadata({
  title: "Access Link · Cirvo",
});
const AccessLinksPage = () => {
  return <AccessLinksTemplate />;
};

export default AccessLinksPage;
