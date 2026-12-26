"use client";

import { useLocale, useTranslations } from "next-intl";
import useMyAttendance from "./useMyAttendance";
import type { MentorSessionItem } from "../types/MentorAttendanceType";

const useRecentSessions = (orgId: string) => {
  const t = useTranslations("dashboard.mentorAttendance");
  const locale = useLocale();

  const { data = [], isPending, isError, refetch } = useMyAttendance(orgId);

  const sessions = data
    .filter((r) => r.status !== "upcoming")
    .sort((a, b) => b.starts_at.localeCompare(a.starts_at))
    .slice(0, 6)
    .map(
      (r) =>
        ({
          id: r.scheduled_session_id,
          title: r.schedule_name,
          date: new Date(r.starts_at).toLocaleDateString(locale, {
            weekday: "short",
            day: "numeric",
            month: "short",
          }),
          status: r.status as MentorSessionItem["status"],
          lateMinutes: Math.round((r.counted_late_seconds ?? 0) / 60),
        }) as MentorSessionItem,
    );

  const getStatusLabel = (status: string, lateMinutes?: number) => {
    const label = t.has(`status.${status}`)
      ? t(`status.${status}`)
      : status.replaceAll("_", " ");

    return status === "late" && lateMinutes
      ? `${label} · ${lateMinutes}m`
      : label;
  };

  return {
    t,
    sessions,
    getStatusLabel,
    isPending,
    isError,
    refetch,
  };
};

export default useRecentSessions;
