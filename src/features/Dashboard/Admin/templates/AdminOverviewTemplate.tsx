import AttendanceByDateCard from "../organisms/AttendanceByDateCard";
import GreetingHeader from "../organisms/GreetingHeader";
import KpiGrid from "../organisms/KpiGrid";
import LiveOfficeCard from "../organisms/LiveOfficeCard";
import NeedsReviewCard from "../organisms/NeedsReviewCard";
import PunctualityCard from "../organisms/PunctualityCard";
import TeamsComparedCard from "../organisms/TeamsComparedCard";

const AdminOverviewTemplate = ({ userName }: { userName: string }) => (
  <div className="mx-auto max-w-6xl space-y-6">
    <GreetingHeader name={userName.split(" ")[0]} />
    <KpiGrid />
    <AttendanceByDateCard />

    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <PunctualityCard />
      </div>
      <NeedsReviewCard />
    </div>

    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <LiveOfficeCard />
      </div>
      <TeamsComparedCard />
    </div>
  </div>
);

export default AdminOverviewTemplate;
