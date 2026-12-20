"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils/utils";

import Title from "@/shared/components/atoms/Title";

import { DECEMBER_CALENDAR_DAYS } from "../data/studentAttendanceReview";
import type { AttendanceStatusKey } from "../types/StudentAttendanceReviewType";
import { cellBgMap, dotColorMap, LEGEND_ORDER, WEEK_DAYS } from "../data/utils";

const AttendanceMonthCalendar = () => {
  const t = useTranslations("dashboard.studentAttendanceReview");
  const [selectedDay, setSelectedDay] = useState<number>(2);

  return (
    <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
      <CardContent className="p-5">
        <Title as="h2" size="sm" variant="primary" className="font-bold">
          {t("calendar.monthTitle")}
        </Title>

        <div className="mt-4 grid grid-cols-7 gap-2 text-center">
          {WEEK_DAYS.map((d) => (
            <span key={d} className="ds-text-secondary text-[11px] font-medium">
              {t(`calendar.days.${d}`)}
            </span>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-7 gap-2">
          {DECEMBER_CALENDAR_DAYS.map((cell, index) => {
            if (cell.day === null) {
              return (
                <div
                  key={`empty-${index}`}
                  className="h-11 rounded-lg bg-[#f3f4f6] dark:bg-[#1e2238]/50"
                />
              );
            }

            const isSelected = selectedDay === cell.day;

            return (
              <button
                key={`day-${cell.day}`}
                type="button"
                onClick={() => setSelectedDay(cell.day!)}
                className={cn(
                  "flex h-11 flex-col items-center justify-center rounded-lg text-xs font-medium transition",
                  cellBgMap[cell.status],
                  isSelected && "ring-2 ring-[#2563eb]",
                )}
              >
                <span>{cell.day}</span>

                {cell.status !== "empty" && (
                  <span
                    className={cn(
                      "mt-0.5 size-1.5 rounded-full",
                      dotColorMap[cell.status],
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="ds-text-secondary mt-5 flex flex-wrap items-center gap-4 text-[11px]">
          {LEGEND_ORDER.map((status) => (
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

export default AttendanceMonthCalendar;
