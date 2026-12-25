import HoursChart from "../molecules/HoursChart";
import PunctualityChart from "../molecules/PunctualityChart";
import ReportMembersTable from "../molecules/ReportMembersTable";
import type {
  HoursData,
  PunctualityData,
  ReportMember,
  ReportPeriod,
} from "../types/report";

interface Props {
  period: ReportPeriod;
  hours?: HoursData[];
  punctuality?: PunctualityData[];
  members?: ReportMember[];
  isLoading?: boolean;
  onOpenEmailRecipients?: () => void;
}

const ReportsContent = ({
  period,
  hours = [],
  punctuality = [],
  members = [],
  onOpenEmailRecipients,
}: Props) => (
  <div className="flex flex-col gap-4">
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <HoursChart period={period} data={hours} />
      <PunctualityChart period={period} data={punctuality} />
    </div>

    <ReportMembersTable
      members={members}
      onOpenEmailRecipients={onOpenEmailRecipients}
    />
  </div>
);

export default ReportsContent;
