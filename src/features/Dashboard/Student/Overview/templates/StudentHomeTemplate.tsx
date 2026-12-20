import StudentHomeSection from "../organisms/StudentHomeSection";

interface StudentHomeTemplateProps {
  name: string;
}

const StudentHomeTemplate = ({ name }: StudentHomeTemplateProps) => (
  <main>
    <StudentHomeSection name={name} />
  </main>
);

export default StudentHomeTemplate;
