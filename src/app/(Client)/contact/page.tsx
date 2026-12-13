import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import ContactSection from "@/features/Home/ContactPage/organisms/ContactSection";

export const metadata = getSeoMetadata({
  title: "Contact · Cirvo",
});

export default function page() {
  return <ContactSection />;
}
