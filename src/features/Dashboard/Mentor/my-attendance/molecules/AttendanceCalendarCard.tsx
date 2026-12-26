"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils/utils";
import { toYMD } from "@/shared/utils/data";
import useMyAttendance from "../hooks/useMyAttendance";
import { AttendanceDayStatus } from "../types/MentorAttendanceType";
import { cellStyleMap, dayKeys, dotColorMap, legendKeys } from "../data/utils";

const AttendanceCalendarCard = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.mentorAttendance");
  const locale = useLocale();
  const { data = [] } = useMyAttendance(orgId);

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const [selectedDay, setSelectedDay] = useState(now.getDate());

  const toDayStatus = (status?: string) =>
    ((legendKeys as readonly string[]).includes(status ?? "")
      ? status
      : "off") as AttendanceDayStatus;

  const days = [
    ...Array.from({ length: new Date(year, month, 1).getDay() }, () => null),
    ...Array.from(
      { length: new Date(year, month + 1, 0).getDate() },
      (_, i) => i + 1,
    ),
  ];

  return (
    <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
      <CardContent className="p-6">
        <h2 className="ds-text-sm ds-text-primary font-bold">
          {now.toLocaleDateString(locale, { month: "long", year: "numeric" })}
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

        <div className="mt-2 grid grid-cols-7 gap-2">
          {days.map((day, idx) => {
            if (day === null) {
              return (
                <div
                  key={`empty-${idx}`}
                  className="h-10 rounded-lg bg-[#f4f5f7] dark:bg-[#1e2238]/50"
                />
              );
            }

            const date = toYMD(new Date(year, month, day));
            const status = toDayStatus(
              data.find((r) => r.local_date === date)?.status,
            );

            return (
              <button
                key={date}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={cn(
                  "flex h-10 flex-col items-center justify-center rounded-lg text-xs font-medium transition",
                  cellStyleMap[status],
                  selectedDay === day && "ring-2 ring-[#3b82f6]",
                )}
              >
                <span>{day}</span>
                {status !== "off" && (
                  <span
                    className={cn(
                      "mt-0.5 size-1.5 rounded-full",
                      dotColorMap[status],
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="ds-text-secondary mt-5 flex flex-wrap items-center gap-4 text-[11px]">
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
