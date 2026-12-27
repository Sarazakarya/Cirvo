"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { useTranslations } from "next-intl";
import Panel from "../atoms/Panel";
import LegendItem from "../molecules/LegendItem";
import type { AttendanceRecord } from "../api/overView";

const PunctualityCard = ({ records }: { records: AttendanceRecord[] }) => {
  const t = useTranslations("dashboard.overview.punctuality");
  const days = [...new Set(records.map((r) => r.local_date))].sort();
  const chartData = days.map((day) => {
    const count = (status: string) =>
      records.filter((r) => r.local_date === day && r.status === status).length;

    return {
      day,
      onTime: count("on_time"),
      late: count("late"),
      absent: count("absent"),
    };
  });

  return (
    <Panel className="space-y-4">
      <div className="flex flex-wrap justify-between gap-3">
        <h2 className="ds-text-primary font-bold">
          {t("title", { days: 14 })}
        </h2>
        <div className="flex flex-wrap gap-4">
          <LegendItem label={t("onTime")} colorClass="bg-[#2f7bff]" />
          <LegendItem label={t("late")} colorClass="bg-[#b45309]" />
          <LegendItem label={t("absent")} colorClass="bg-[#dc2626]" />
        </div>
      </div>

      <div className="h-48 w-full" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barCategoryGap="30%">
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis dataKey="day" tick={false} axisLine={false} />
            <Tooltip cursor={{ fill: "var(--muted)", opacity: 0.3 }} />
            <Bar
              dataKey="onTime"
              name={t("onTime")}
              stackId="a"
              fill="#2f7bff"
            />
            <Bar dataKey="late" name={t("late")} stackId="a" fill="#b45309" />
            <Bar
              dataKey="absent"
              name={t("absent")}
              stackId="a"
              fill="#dc2626"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
};

export default PunctualityCard;
