import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import PreferencesTemplate from "@/features/Dashboard/(Admin)/preferences/templates/PreferencesTemplate";

export const metadata = getSeoMetadata({
  title: "preferences · Cirvo",
});
export default function AdminpreferencesPage() {
  return <PreferencesTemplate />;
}
