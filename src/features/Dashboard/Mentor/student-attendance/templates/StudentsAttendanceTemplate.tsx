import StudentsAttendanceSection from "../organisms/StudentsAttendanceSection";

const StudentsAttendanceTemplate = ({ orgId }: { orgId: string }) => (
  <main>
    <StudentsAttendanceSection orgId={orgId} />
  </main>
);

export default StudentsAttendanceTemplate;
