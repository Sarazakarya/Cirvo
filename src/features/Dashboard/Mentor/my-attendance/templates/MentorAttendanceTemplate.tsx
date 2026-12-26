import MentorAttendanceSection from "../organisms/MentorAttendanceSection";

const MentorAttendanceTemplate = ({ orgId }: { orgId: string }) => (
  <main>
    <MentorAttendanceSection orgId={orgId} />
  </main>
);

export default MentorAttendanceTemplate;
