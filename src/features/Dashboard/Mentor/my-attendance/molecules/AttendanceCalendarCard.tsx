"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils/utils";
import { calendarDaysDecember2026 } from "../data/mentorAttendance";
import { AttendanceDayStatus } from "../types/MentorAttendanceType";
import { cellStyleMap, dayKeys, dotColorMap, legendKeys } from "../data/utils";

const AttendanceCalendarCard = () => {
  const t = useTranslations("dashboard.mentorAttendance");
  const [selectedDay, setSelectedDay] = useState<number>(2);

  return (
    <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
      <CardContent className="p-6">
        <h2 className="ds-text-sm ds-text-primary font-bold">
          {t("calendar.monthTitle")}
        </h2>

        <div className="mt-5 grid grid-cols-7 gap-2 text-center">
          {dayKeys.map((key) => (
            <span
              key={key}
              className="ds-text-secondary text-[11px] font-medium"
            >
              {t(`calendar.days.${key}`)}
            </span>
          ))}
        </div>

        {/* Days Grid */}
        <div className="mt-2 grid grid-cols-7 gap-2">
          {calendarDaysDecember2026.map((item, idx) => {
            if (item.day === null) {
              return (
                <div
                  key={`empty-${idx}`}
                  className="h-10 rounded-lg bg-[#f4f5f7] dark:bg-[#1e2238]/50"
                />
              );
            }

            const isSelected = selectedDay === item.day;

            return (
              <button
                key={`day-${item.day}`}
                type="button"
                onClick={() => setSelectedDay(item.day!)}
                className={cn(
                  "flex h-10 flex-col items-center justify-center rounded-lg text-xs font-medium transition",
                  cellStyleMap[item.status],
                  isSelected && "ring-2 ring-[#3b82f6]",
                )}
              >
                <span>{item.day}</span>
                {item.status !== "off" && (
                  <span
                    className={cn(
                      "mt-0.5 size-1.5 rounded-full",
                      dotColorMap[item.status],
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-[11px] ds-text-secondary">
          {legendKeys.map((status) => (
            <span key={status} className="inline-flex items-center gap-1.5">
              <span
                className={cn("size-2 rounded-full", dotColorMap[status])}
              />
              {t(`status.${status}`)}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default AttendanceCalendarCard;
