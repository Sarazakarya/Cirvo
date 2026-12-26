
import StudentHomeSection from "../organisms/StudentHomeSection";

const StudentHomeTemplate = (props: { name: string; orgId: string }) => (
  <main>
    <StudentHomeSection {...props} />
  </main>
);

export default StudentHomeTemplate;
