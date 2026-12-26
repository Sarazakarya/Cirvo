"use client";

import { useQuery } from "@tanstack/react-query";
import { toYMD } from "@/shared/utils/data";
import { getChats, getRecordings, getSessions } from "../api/studentHome";
import { studentHomeKpis } from "../data/studentHome";

const useStudentHome = (orgId: string) => {
  const sessions = useQuery({
    queryKey: ["student-sessions", orgId],
    queryFn: () => getSessions(orgId),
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
  });

  const chats = useQuery({
    queryKey: ["student-chats", orgId],
    queryFn: () => getChats(orgId),
  });

  const mentorChat = chats.data?.data.find(
    (c) => c.other?.role === "mentor" && c.last_message,
  );

  return {
    nextSession: sessions.data?.next,
    todaySessions: sessions.data?.today ?? [],
    mentorChat,
    recordings: (recordings.data?.data ?? [])
      .filter((r) => r.drive_url)
      .slice(0, 3),
    kpis: studentHomeKpis,
    isPending: sessions.isPending || recordings.isPending || chats.isPending,
    isError: sessions.isError || recordings.isError || chats.isError,
  };
};

export default useStudentHome;
