import { useTranslations } from "next-intl";
import KpiCard from "../molecules/KpiCard";
import type { AttendanceRecord } from "../api/overView";

interface Props {
  today: AttendanceRecord[];
  expected: number;
  presentNow: number;
}

const KpiGrid = ({ today, expected, presentNow }: Props) => {
  const t = useTranslations("dashboard.overview.kpi");
  const count = (status: string) =>
    today.filter((r) => r.status === status).length;

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
      <KpiCard
        featured
        className="col-span-2"
        label={t("presentNow")}
        value={presentNow}
        hint={t("ofExpected", { expected })}
      />
      <KpiCard label={t("onTime")} value={count("on_time")} hint="" />
      <KpiCard
        label={t("late")}
        labelClassName="ds-text-warning"
        value={count("late")}
        hint=""
      />
      <KpiCard
        label={t("absent")}
        labelClassName="ds-text-danger"
        value={count("absent")}
        hint={t("finalAfterWindow")}
      />
      <KpiCard
        label={t("pending")}
        value={count("pending_review")}
        hint={t("needsDecision")}
      />
    </div>
  );
};

export default KpiGrid;
