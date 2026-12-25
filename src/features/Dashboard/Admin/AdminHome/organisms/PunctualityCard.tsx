"use client";

import {
  BarChart,
  Bar,
  XAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useTranslations } from "next-intl";
import Panel from "../atoms/Panel";
import PanelHeader from "../molecules/PanelHeader";
import LegendItem from "../molecules/LegendItem";
import { PUNCTUALITY_DAYS } from "../data/adminOverview";

const PunctualityCard = () => {
  const t = useTranslations("dashboard.overview.punctuality");

  const chartData = PUNCTUALITY_DAYS.map(([onTime, late, absent], index) => ({
    day: index + 1,
    onTime,
    late,
    absent,
  }));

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

      <div className="h-48 w-full" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 5, right: 0, left: 0, bottom: 0 }}
            barCategoryGap="30%"
          >
            <CartesianGrid vertical={false} stroke="var(--border)" />

            <XAxis
              dataKey="day"
              tick={false}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip cursor={{ fill: "var(--muted)", opacity: 0.3 }} />

            <Bar dataKey="onTime" stackId="attendance" fill="#2f7bff" />

            <Bar dataKey="late" stackId="attendance" fill="#b45309" />

            <Bar
              dataKey="absent"
              stackId="attendance"
              fill="#dc2626"
              radius={[3, 3, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
};

export default PunctualityCard;
