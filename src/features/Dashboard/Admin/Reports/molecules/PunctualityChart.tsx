"use client";

import { useTranslations } from "next-intl";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";
import Text from "@/shared/components/atoms/Text";
import { PUNCTUALITY_DATA } from "../data/reports";
import type { PunctualityData, ReportPeriod } from "../types/report";

interface Props {
  period: ReportPeriod;
  data?: PunctualityData[];
}

const PunctualityChart = ({ period, data }: Props) => {
  const t = useTranslations("dashboard.reports");
  const chartData = data && data.length > 0 ? data : PUNCTUALITY_DATA[period];

  return (
    <Panel className="space-y-4">
      <Text size="sm" variant="primary" className="font-semibold">
        {t("punctuality.title")}
      </Text>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient
                id="punctualityGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="var(--color-brand)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-brand)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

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
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }}
            />
            <Tooltip
              labelFormatter={(value) => t(`labels.${value}`)}
              formatter={(value) => [`${value ?? 0}%`, t("punctuality.title")]}
              contentStyle={{
                background: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              name={t("punctuality.title")}
              stroke="var(--color-brand)"
              strokeWidth={2}
              fill="url(#punctualityGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
};

export default PunctualityChart;
