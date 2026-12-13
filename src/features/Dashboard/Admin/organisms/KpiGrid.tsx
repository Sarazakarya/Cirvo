import { useTranslations } from "next-intl";
import KpiCard from "../molecules/KpiCard";
import { KPI } from "../data/adminOverview";

const KpiGrid = () => {
  const t = useTranslations("dashboard.overview.kpi");

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
      <KpiCard
        featured
        className="col-span-2"
        label={t("presentNow")}
        value={KPI.presentNow}
        hint={t("ofExpected", { expected: KPI.expected })}
      />

      <KpiCard
        label={t("onTime")}
        value={KPI.onTime}
        hint={<span className="ds-text-success">▲ {KPI.onTimeChange}%</span>}
      />

      <KpiCard
        label={t("late")}
        labelClassName="ds-text-warning"
        value={KPI.late}
        hint={<span className="ds-text-warning">▲ {KPI.lateChange}</span>}
      />

      <KpiCard
        label={t("absent")}
        labelClassName="ds-text-danger"
        value={KPI.absent}
        hint={t("finalAfterWindow")}
      />

      <KpiCard
        label={t("pending")}
        value={KPI.pending}
        hint={t("needsDecision")}
      />
    </div>
  );
};

export default KpiGrid;
