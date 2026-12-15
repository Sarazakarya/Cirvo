import { useTranslations } from "next-intl";
import StatCard from "./StatCard";
import { AttendanceStatus } from "../types/attendancetype";
import { STATUS_VARIANT } from "../data/attendance";

interface Props {
  stats: { status: AttendanceStatus; count: number }[];
}

const AttendanceStats = ({ stats }: Props) => {
  const t = useTranslations("dashboard.attendance.statuses");

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {stats.map((item) => (
        <StatCard
          key={item.status}
          label={t(item.status)}
          value={item.count}
          variant={STATUS_VARIANT[item.status]}
        />
      ))}
    </div>
  );
};

export default AttendanceStats;
