// Schedule/hooks/useStudentSchedule.ts
"use client";

import { useLocale } from "next-intl";
import apiClient from "@/services/ApiClient";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getScheduledSessions } from "../api/getScheduledSessions";
import type { ScheduleDay, ScheduleEvent, ScheduleWeekKey } from "../types/StudentScheduleType";



const toYMD = (date: Date) => date.toLocaleDateString("en-CA");

export function useStudentSchedule(week: ScheduleWeekKey) {
  const locale = useLocale();
  const start = new Date();
  start.setDate(start.getDate() - ((start.getDay() + 1) % 7));
  if (week === "nextWeek") start.setDate(start.getDate() + 7);

  const days: ScheduleDay[] = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(start);
    date.setDate(start.getDate() + i);

    return {
      date: toYMD(date),
      name: date.toLocaleDateString(locale, { weekday: "short" }),
      label: date.toLocaleDateString(locale, {
        day: "numeric",
        month: "short",
      }),
      isToday: toYMD(date) === toYMD(new Date()),
    };
  });

  const me = useApiQuery({
    queryKey: ["account"],
    queryFn: () =>
      apiClient.get<{
        data: { memberships: { organization: { id: string } }[] };
      }>("/me"),
  });
  const orgId = me.data?.data.memberships[0]?.organization.id;

  const sessions = useApiQuery({
    queryKey: ["scheduled-sessions", orgId, days[0].date],
    queryFn: () => getScheduledSessions(orgId!, days[0].date, days[6].date),
    options: { enabled: Boolean(orgId) },
  });

  const formatTime = (date: Date) =>
    date.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" });

  const events: ScheduleEvent[] = (sessions.data?.data ?? [])
    .filter((session) => session.state !== "cancelled")
    .map((session) => {
      const from = new Date(session.starts_at);
      const to = new Date(session.ends_at);

      return {
        id: session.id,
        dayIndex: days.findIndex((day) => day.date === session.local_date),
        startHour: from.getHours() + from.getMinutes() / 60,
        durationHours: (to.getTime() - from.getTime()) / 3_600_000,
        timeRange: `${formatTime(from)} - ${formatTime(to)}`,
        room: session.room?.name ?? "—",
      };
    });

  return {
    days,
    events,
    isPending: me.isPending || (!!orgId && sessions.isPending),
    isError: me.isError || sessions.isError,
  };
}
