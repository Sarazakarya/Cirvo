import { useTranslations } from "next-intl";
import Panel from "../atoms/Panel";
import PanelHeader from "../molecules/PanelHeader";
import LegendItem from "../molecules/LegendItem";
import { KPI, PUNCTUALITY_DAYS } from "../data/adminOverview";

const PunctualityCard = () => {
  const t = useTranslations("dashboard.overview.punctuality");

  return (
    <Panel className="space-y-4">
      <PanelHeader
        title={t("title", { days: PUNCTUALITY_DAYS.length })}
        action={
          <div className="flex flex-wrap gap-4">
            <LegendItem label={t("onTime")} colorClass="bg-[#2f7bff]" />
            <LegendItem label={t("late")} colorClass="bg-[#b45309]" />
            <LegendItem label={t("absent")} colorClass="bg-[#dc2626]" />
          </div>
        }
      />

      <div className="relative h-48" dir="ltr" aria-hidden="true">
        <div className="absolute inset-0 flex flex-col justify-between">
          {[0, 1, 2, 3, 4].map((line) => (
            <span key={line} className="border-t border-border" />
          ))}
        </div>

        <div className="relative flex h-full items-stretch gap-1.5 sm:gap-2.5">
          {PUNCTUALITY_DAYS.map(([onTime, late, absent], index) => (
            <div
              key={index}
              className="flex flex-1 flex-col-reverse justify-start"
            >
              <span
                className="bg-[#2f7bff]"
                style={{ height: `${(onTime / KPI.expected) * 100}%` }}
              />
              <span
                className="bg-[#b45309]"
                style={{ height: `${(late / KPI.expected) * 100}%` }}
              />
              <span
                className="rounded-t-sm bg-[#dc2626]"
                style={{ height: `${(absent / KPI.expected) * 100}%` }}
              />
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
};

export default PunctualityCard;
