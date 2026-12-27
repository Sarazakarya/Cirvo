"use client";

import apiClient from "@/services/ApiClient";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import {
  getAttendance,
  getPendingRequests,
  getPresence,
  getTeams,
} from "../api/overView";

export type PendingRequest = {
  id: string;
  reason: string;
  membership?: { name: string };
  attendance?: { local_date: string };
};

export type Member = { id: string; teams?: { id: string }[] };

export const toYMD = (date: Date) => date.toLocaleDateString("en-CA");

export function useAdminOverview(orgId: string) {
  const to = new Date();
  const from = new Date();
  from.setDate(to.getDate() - 13);

  const attendance = useApiQuery({
    queryKey: ["overview-attendance", orgId, toYMD(to)],
    queryFn: () => getAttendance(orgId, toYMD(from), toYMD(to)),
  });
  const teams = useApiQuery({
    queryKey: ["teams", orgId],
    queryFn: () => getTeams(orgId),
  });

  const members = useApiQuery({
    queryKey: ["members", orgId],
    queryFn: () => apiClient.get<{ data: Member[] }>(`/orgs/${orgId}/members`),
  });
  const requests = useApiQuery({
    queryKey: ["pending-requests", orgId],
    queryFn: () => getPendingRequests(orgId),
  });
  const presence = useApiQuery({
    queryKey: ["presence", orgId],
    queryFn: () => getPresence(orgId),
    options: { refetchInterval: 30000 },
  });

  const all = [attendance, teams, members, requests, presence];
  const isError = all.some((query) => query.isError);
  const isPending = !isError && all.some((query) => !query.data);

  return {
    records: attendance.data?.data ?? [],
    teams: teams.data?.data ?? [],
    members: members.data?.data ?? [],
    requests: (requests.data?.data ?? []) as PendingRequest[],
    users: presence.data?.data ?? [],
    isPending,
    isError,
    refetch: () => all.forEach((query) => void query.refetch()),
  };
}
