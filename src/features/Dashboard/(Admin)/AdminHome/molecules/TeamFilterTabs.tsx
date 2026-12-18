"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import { TEAM_KEYS } from "../data/adminOverview";

const TeamFilterTabs = () => {
  const t = useTranslations("dashboard.overview.teams");
  const [active, setActive] = useState<(typeof TEAM_KEYS)[number]>("all");

  return (
    <div
      className="ds-bg-card flex gap-1 overflow-x-auto rounded-lg border border-border p-1"
      role="tablist"
    >
      {TEAM_KEYS.map((key) => (
        <button
          key={key}
          type="button"
          role="tab"
          aria-selected={active === key}
          onClick={() => setActive(key)}
          className={cn(
            "ds-text-xs shrink-0 rounded-md px-3 py-1.5 font-medium transition-colors",
            active === key
              ? "ds-bg-brand-soft ds-text-brand"
              : "ds-text-secondary hover:text-foreground",
          )}
        >
          {t(key)}
        </button>
      ))}
    </div>
  );
};

export default TeamFilterTabs;
