"use client";

import { useQuery } from "@tanstack/react-query";
import { toYMD } from "@/shared/utils/data";
import {
  getAttendanceDashboard,
  getChats,
  getRecordings,
  getSessions,
} from "../api/studentHome";

const useStudentHome = (orgId: string) => {
  const sessions = useQuery({
    queryKey: ["student-sessions", orgId],
    queryFn: () => getSessions(orgId),
    enabled: Boolean(orgId),
    select: (res) => {
      const list = [...res.data].sort((a, b) =>
        a.starts_at.localeCompare(b.starts_at),
      );

      return {
        next: list.find((s) => new Date(s.ends_at).getTime() > Date.now()),
        today: list.filter((s) => s.local_date === toYMD(new Date())),
      };
    },
  });

  const recordings = useQuery({
    queryKey: ["student-recordings", orgId],
    queryFn: () => getRecordings(orgId),
    enabled: Boolean(orgId),
  });

  const chats = useQuery({
    queryKey: ["student-chats", orgId],
    queryFn: () => getChats(orgId),
    enabled: Boolean(orgId),
  });

  const dashboard = useQuery({
    queryKey: ["student-attendance-dashboard", orgId],
    queryFn: () => getAttendanceDashboard(orgId),
    enabled: Boolean(orgId),
    retry: false,
  });

  const mentorChat = chats.data?.data.find(
    (c) => c.other?.role === "mentor" && c.last_message,
  );

  const d = dashboard.data?.data;

  const kpis = {
    attendanceRate: d?.attendance_rate ?? 0,
    timesLate: d?.times_late ?? 0,
    connectedHours:
      d?.connected_seconds != null
        ? Number((d.connected_seconds / 3600).toFixed(1))
        : 0,
    sessionsLeft: d?.sessions_left ?? 0,
  };

  return {
    nextSession: sessions.data?.next,
    todaySessions: sessions.data?.today ?? [],
    mentorChat,
    recordings: (recordings.data?.data ?? [])
      .filter((r) => r.drive_url)
      .slice(0, 3),
    kpis,
    isDashboardError: dashboard.isError,
    isPending: sessions.isPending || recordings.isPending || chats.isPending,
    isError: sessions.isError || recordings.isError || chats.isError,
  };
};

export default useStudentHome;
