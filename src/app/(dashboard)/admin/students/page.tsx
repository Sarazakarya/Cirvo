import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import StudentsTemplate from "@/features/Dashboard/(Admin)/Students/templates/StudentsTemplate";

export const metadata = getSeoMetadata({
  title: "Students · Cirvo",
});
const StudentsPage = () => {
  return <StudentsTemplate />;
};

export default StudentsPage;
