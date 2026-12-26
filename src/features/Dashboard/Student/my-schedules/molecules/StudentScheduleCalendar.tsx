"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils/utils";
import { SCHEDULE_HOURS } from "../data/studentSchedule";
import { formatHourLabel, ROW_HEIGHT } from "../data/utils";
import type { ScheduleDay, ScheduleEvent } from "../types/StudentScheduleType";

interface Props {
  days: ScheduleDay[];
  events: ScheduleEvent[];
  onSelectEvent: (event: ScheduleEvent) => void;
}

const StudentScheduleCalendar = ({ days, events, onSelectEvent }: Props) => {
  const gridHeight = SCHEDULE_HOURS.length * ROW_HEIGHT;
  const firstHour = SCHEDULE_HOURS[0];

  return (
    <Card className="ds-bg-card border-border overflow-hidden rounded-2xl shadow-xs">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <div className="min-w-[820px]">
            <div className="border-border grid grid-cols-[72px_repeat(7,minmax(0,1fr))] border-b">
              <div className="border-border border-e p-3" />
              {days.map((day) => (
                <div
                  key={day.date}
                  className={cn(
                    "border-border flex items-center justify-center gap-1.5 border-e py-3 text-xs font-semibold last:border-e-0",
                    day.isToday
                      ? "bg-[#f4f6ff] text-[#2563eb] dark:bg-[#1e2647]"
                      : "ds-text-secondary",
                  )}
                >
                  <span>{day.name}</span>
                  <span>{day.label}</span>
                </div>
              ))}
            </div>

            <div
              className="relative grid grid-cols-[72px_repeat(7,minmax(0,1fr))]"
              style={{ height: `${gridHeight}px` }}
            >
              <div className="border-border relative border-e">
                {SCHEDULE_HOURS.map((hour, index) => (
                  <div
                    key={hour}
                    style={{ top: `${index * ROW_HEIGHT}px` }}
                    className="ds-text-secondary absolute inset-x-0 -translate-y-1/2 pe-2.5 text-end text-[11px] font-medium"
                  >
                    {index === 0 ? "" : formatHourLabel(hour)}
                  </div>
                ))}
              </div>

              {days.map((day, dayIndex) => (
                <div
                  key={day.date}
                  className={cn(
                    "border-border relative border-e last:border-e-0",
                    day.isToday && "bg-[#f8faff] dark:bg-[#171d36]/60",
                  )}
                >
                  {SCHEDULE_HOURS.map((hour, index) => (
                    <div
                      key={hour}
                      style={{
                        top: `${index * ROW_HEIGHT}px`,
                        height: `${ROW_HEIGHT}px`,
                      }}
                      className="border-border/70 absolute inset-x-0 border-b"
                    />
                  ))}

                  {events
                    .filter((event) => event.dayIndex === dayIndex)
                    .map((event) => (
                      <button
                        key={event.id}
                        type="button"
                        onClick={() => onSelectEvent(event)}
                        style={{
                          top: `${(event.startHour - firstHour) * ROW_HEIGHT + 4}px`,
                          height: `${Math.max(event.durationHours * ROW_HEIGHT - 8, 44)}px`,
                        }}
                        className="absolute inset-x-1.5 z-10 flex cursor-pointer flex-col items-start overflow-hidden rounded-xl border border-blue-700 bg-blue-600 p-2.5 text-start text-white shadow-xs"
                      >
                        <span className="line-clamp-2 text-[11px] leading-snug font-semibold">
                          {event.room}
                        </span>
                        <span
                          dir="ltr"
                          className="mt-1 text-[10px] leading-tight text-white/90"
                        >
                          {event.timeRange}
                        </span>
                      </button>
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudentScheduleCalendar;
