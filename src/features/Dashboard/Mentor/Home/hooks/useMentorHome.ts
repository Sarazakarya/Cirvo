"use client";
import { useQuery } from "@tanstack/react-query";
import { toYMD } from "@/shared/utils/data";
import { getRecords, type Session } from "../api/mentorHome";

const useMentorHome = (orgId: string) => {
  const { data, isPending, isError } = useQuery({
    queryKey: ["mentor-home", orgId],
    queryFn: () => getRecords(orgId),
  });

  const records = data?.data ?? [];
  const map = new Map<string, Session>();
  records.forEach((r) => {
    const session = map.get(r.scheduled_session_id) ?? {
      ...r,
      expected: 0,
    };

    if (r.membership.role === "student") {
      session.expected += 1;
    }

    map.set(r.scheduled_session_id, session);
  });

  const sessions = [...map.values()].sort((a, b) =>
    a.starts_at.localeCompare(b.starts_at),
  );

  const todayKey = toYMD(new Date());
  const today = sessions.filter((s) => s.local_date === todayKey);
  const students = new Set(
    records
      .filter(
        (r) => r.local_date === todayKey && r.membership.role === "student",
      )
      .map((r) => r.membership.id),
  ).size;

  const next = sessions.find((s) => new Date(s.ends_at) > new Date());

  return {
    today,
    next,
    todaySessionsCount: today.length,
    students,
    isPending,
    isError,
  };
};

export default useMentorHome;
