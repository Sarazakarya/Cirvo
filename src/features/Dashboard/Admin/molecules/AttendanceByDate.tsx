"use client";
import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/utils";
import AttendanceListPanel from "./AttendanceListPanel";
import PanelHeader from "./PanelHeader";
import { ATTENDANCE_BY_DATE, DateRange } from "../data/adminOverview";

interface Props {
  dateLabels: Record<DateRange, string>;
}

const AttendanceByDate = ({ dateLabels }: Props) => {
  const t = useTranslations("dashboard.overview.byDate");
  const tp = useTranslations("dashboard.people");
  const [range, setRange] = useState<DateRange>("today");

  const data = ATTENDANCE_BY_DATE[range];

  const toRows = (list: (typeof data)["late"]) =>
    list.map((item) => ({
      name: tp(`${item.person}.name`),
      initials: tp(`${item.person}.initials`),
      tone: item.tone,
      phone: item.phone,
    }));

  return (
    <div className="space-y-4">
      <PanelHeader
        title={t("title")}
        subtitle={dateLabels[range]}
        action={
          <div className="flex items-center gap-2">
            <div className="ds-bg-muted flex rounded-lg p-0.5">
              {(["today", "yesterday"] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRange(key)}
                  className={cn(
                    "ds-text-xs rounded-md px-3 py-1.5 font-medium transition-colors",
                    range === key
                      ? "ds-bg-card ds-text-primary shadow-sm"
                      : "ds-text-secondary",
                  )}
                >
                  {t(key)}
                </button>
              ))}
            </div>

            {/* UI only: the date picker is not connected yet */}
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="text-primary"
            >
              <CalendarDays className="size-4" />
              {t("pickDate")}
            </Button>
          </div>
        }
      />

      <div className="grid gap-3 md:grid-cols-2">
        <AttendanceListPanel
          title={t("late")}
          columnLabel={t("mobile")}
          emptyText={t("none")}
          rows={toRows(data.late)}
        />
        <AttendanceListPanel
          title={t("absent")}
          columnLabel={t("mobile")}
          emptyText={t("none")}
          rows={toRows(data.absent)}
        />
      </div>

      <p className="ds-text-xs ds-text-secondary">{t("note")}</p>
    </div>
  );
};

export default AttendanceByDate;
