"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import { ScheduleWeekKey } from "../types/StudentScheduleType";

interface ScheduleWeekSwitcherProps {
  value: ScheduleWeekKey;
  onChange: (week: ScheduleWeekKey) => void;
}

const ScheduleWeekSwitcher = ({
  value,
  onChange,
}: ScheduleWeekSwitcherProps) => {
  const t = useTranslations("dashboard.studentSchedule.switcher");

  return (
    <div
      role="tablist"
      aria-label={t("label")}
      className="border-border bg-muted/60 inline-flex items-center rounded-xl border p-1"
    >
      {(["thisWeek", "nextWeek"] as const).map((week) => {
        const active = value === week;
        return (
          <button
            key={week}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(week)}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-xs font-medium transition",
              active
                ? "ds-bg-card ds-text-primary shadow-xs"
                : "ds-text-secondary hover:ds-text-primary",
            )}
          >
            {t(week)}
          </button>
        );
      })}
    </div>
  );
};

export default ScheduleWeekSwitcher;
