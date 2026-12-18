"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import { FILTERS } from "../data/schedules";
import type { FilterKey } from "../types/ScheduleType";

interface Props {
  value: FilterKey;
  onChange: (value: FilterKey) => void;
}

const ScheduleFilterTabs = ({ value, onChange }: Props) => {
  const t = useTranslations("dashboard.schedules.tabs");

  return (
    <div role="tablist" className="ds-bg-card flex gap-1 rounded-lg border border-border p-1">
      {FILTERS.map((key) => (
        <button
          key={key}
          type="button"
          role="tab"
          aria-selected={value === key}
          onClick={() => onChange(key)}
          className={cn(
            "ds-text-xs rounded-md px-3 py-1.5 font-medium transition-colors",
            value === key ? "ds-bg-brand-soft ds-text-brand" : "ds-text-secondary hover:text-foreground",
          )}
        >
          {t(key)}
        </button>
      ))}
    </div>
  );
};

export default ScheduleFilterTabs;
