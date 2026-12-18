"use client";

import { useTranslations } from "next-intl";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";
import Text from "@/shared/components/atoms/Text";
import { HOURS_DATA } from "../data/reports";
import type { ReportPeriod } from "../types/report";

interface Props {
  period: ReportPeriod;
}

const HoursChart = ({ period }: Props) => {
  const t = useTranslations("dashboard.reports");

  return (
    <Panel className="space-y-4">
      <Text size="sm" variant="primary" className="font-semibold">
        {t("hours.title")}
      </Text>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={HOURS_DATA[period]} barGap={6}>
            <CartesianGrid
              stroke="var(--color-border)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              tickFormatter={(value) => t(`labels.${value}`)}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }}
            />
            <Tooltip
              labelFormatter={(value) => t(`labels.${value}`)}
              contentStyle={{
                background: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Bar
              dataKey="scheduled"
              name={t("hours.scheduled")}
              fill="var(--color-info)"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="connected"
              name={t("hours.connected")}
              fill="var(--color-brand)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap gap-4">
        <Text size="xs" variant="secondary" className="flex items-center gap-2">
          <span className="size-2 rounded-sm bg-info" />
          {t("hours.scheduled")}
        </Text>
        <Text size="xs" variant="secondary" className="flex items-center gap-2">
          <span className="size-2 rounded-sm bg-brand" />
          {t("hours.connected")}
        </Text>
      </div>
    </Panel>
  );
};

export default HoursChart;
