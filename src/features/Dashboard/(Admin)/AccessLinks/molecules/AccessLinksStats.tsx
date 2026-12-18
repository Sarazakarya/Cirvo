import { useTranslations } from "next-intl";
import StatCard from "../atoms/StatCard";

interface Props {
  stats: {
    active: number;
    guests: number;
    revoked: number;
  };
}

const AccessLinksStats = ({ stats }: Props) => {
  const t = useTranslations("dashboard.accessLinks");

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      <StatCard title={t("stats.active")} value={stats.active} />
      <StatCard title={t("stats.guests")} value={stats.guests} />
      <StatCard title={t("stats.revoked")} value={stats.revoked} />
    </div>
  );
};

export default AccessLinksStats;
