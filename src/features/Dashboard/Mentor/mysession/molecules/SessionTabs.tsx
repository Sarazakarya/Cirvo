"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import { RANGES } from "../data/sessions";
import type { SessionRange } from "../types/SessionType";

interface Props {
  value: SessionRange;
  onChange: (value: SessionRange) => void;
}

const SessionTabs = ({ value, onChange }: Props) => {
  const t = useTranslations("dashboard.mySessions.tabs");

  return (
    <div
      role="tablist"
      className="ds-bg-card flex gap-1 rounded-lg border border-border p-1"
    >
      {RANGES.map((key) => (
        <button
          key={key}
          type="button"
          role="tab"
          aria-selected={value === key}
          onClick={() => onChange(key)}
          className={cn(
            "ds-text-xs rounded-md px-3 py-1.5 font-medium transition-colors",
            value === key
              ? "bg-muted text-foreground"
              : "ds-text-secondary hover:text-foreground",
          )}
        >
          {t(key)}
        </button>
      ))}
    </div>
  );
};

export default SessionTabs;
