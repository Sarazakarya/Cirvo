"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import type { ReportPeriod } from "../types/report";

interface Props {
  value: ReportPeriod;
  onChange: (value: ReportPeriod) => void;
}

const PERIODS: ReportPeriod[] = ["daily", "weekly", "monthly"];

const ReportPeriodTabs = ({ value, onChange }: Props) => {
  const t = useTranslations("dashboard.reports.periods");

  return (
    <div className="ds-bg-card flex gap-1 rounded-lg border border-border p-1">
      {PERIODS.map((period) => (
        <button
          key={period}
          type="button"
          onClick={() => onChange(period)}
          aria-pressed={value === period}
          className={cn(
            "rounded-md px-3 py-2 text-xs font-medium transition-colors",
            value === period
              ? "ds-bg-brand-soft ds-text-brand"
              : "ds-text-secondary hover:text-foreground"
          )}
        >
          {t(period)}
        </button>
      ))}
    </div>
  );
};

export default ReportPeriodTabs;