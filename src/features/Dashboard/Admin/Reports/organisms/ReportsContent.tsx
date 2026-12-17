import HoursChart from "../molecules/HoursChart";
import PunctualityChart from "../molecules/PunctualityChart";
import ReportMembersTable from "../molecules/ReportMembersTable";
import type { ReportPeriod } from "../types/report";

interface Props {
  period: ReportPeriod;
}

const ReportsContent = ({ period }: Props) => (
  <div className="flex flex-col gap-4">
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <HoursChart period={period} />
      <PunctualityChart period={period} />
    </div>

    <ReportMembersTable />
  </div>
);

export default ReportsContent;