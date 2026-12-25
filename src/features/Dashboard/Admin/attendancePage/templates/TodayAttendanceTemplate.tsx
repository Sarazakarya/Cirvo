import TodayAttendanceView from "../organisms/TodayAttendanceView";

const TodayAttendanceTemplate = ({ orgId }: { orgId: string }) => (
  <div>
    <TodayAttendanceView orgId={orgId} />
  </div>
);

export default TodayAttendanceTemplate;
