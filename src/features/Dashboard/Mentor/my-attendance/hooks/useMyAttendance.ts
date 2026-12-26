"use client";

import { useQuery } from "@tanstack/react-query";
import apiClient from "@/services/ApiClient";
import { toYMD } from "@/shared/utils/data";

export type MyRecord = {
  scheduled_session_id: string;
  membership: { id: string };
  schedule_name: string;
  local_date: string;
  starts_at: string;
  status: string;
  counted_late_seconds: number | null;
  connected_seconds: number | null;
};

type Me = { memberships: { id: string; organization: { id: string } }[] };

export default function useMyAttendance(orgId: string) {
  return useQuery({
    queryKey: ["my-attendance", orgId],
    queryFn: async () => {
      const now = new Date();
      const [me, attendance] = await Promise.all([
        apiClient.get<{ data: Me }>("/me"),
        apiClient.get<{ data: MyRecord[] }>(`/orgs/${orgId}/attendance`, {
          from: toYMD(new Date(now.getFullYear(), now.getMonth() - 1, 1)),
          to: toYMD(now),
        }),
      ]);
      const myId = me.data.memberships.find(
        (m) => m.organization.id === orgId,
      )?.id;

      return attendance.data.filter((r) => r.membership.id === myId);
    },
  });
}