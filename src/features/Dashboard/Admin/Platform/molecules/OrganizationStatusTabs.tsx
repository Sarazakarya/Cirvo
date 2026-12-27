"use client";

import { useTranslations } from "next-intl";
import { Skeleton } from "@/components/ui/skeleton";

type TabStatus = "pending" | "rejected";

interface Props {
  active: TabStatus;
  counts: Record<TabStatus, number>;
  isLoading: boolean;
  onChange: (status: TabStatus) => void;
}

const OrganizationStatusTabs = ({
  active,
  counts,
  isLoading,
  onChange,
}: Props) => {
  const t = useTranslations("platform");

  return (
    <div className="flex gap-2 border-b border-border">
      {(["pending", "rejected"] as const).map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
            active === tab
              ? "border-[#6254e7] text-[#6254e7]"
              : "ds-text-secondary border-transparent hover:text-foreground"
          }`}
        >
          {t(`pages.${tab}`)}
          {isLoading ? (
            <Skeleton className="h-5 w-7 rounded-full bg-gray-100" />
          ) : (
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                active === tab
                  ? "bg-[#6254e7]/10 text-[#6254e7]"
                  : "bg-muted ds-text-secondary"
              }`}
            >
              {counts[tab]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default OrganizationStatusTabs;
