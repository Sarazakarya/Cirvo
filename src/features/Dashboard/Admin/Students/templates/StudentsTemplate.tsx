import StudentsSection from "../organisms/StudentsSection";

const StudentsTemplate = ({ orgId }: { orgId: string }) => (
  <main>
    <StudentsSection orgId={orgId} />
  </main>
);

export default StudentsTemplate;
