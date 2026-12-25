"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { getSummary, postRecipient, type Recipient } from "../api/reports";
import type {
  AdminReportsSummary,
  ReportMember,
  ReportPeriod,
} from "../types/report";

type SummaryRecord = {
  membership: { id: string; name: string; role: string };
  expected: number;
  late: number;
  attended: number;
  avg_counted_late_seconds: number | null;
  connected_seconds: number;
  scheduled_seconds: number;
  early_departures: number;
  punctuality_rate: number | null;
};

const hours = (seconds: number) => `${Math.round((seconds / 3600) * 10) / 10}h`;

const toMembers = (records: SummaryRecord[]): ReportMember[] => {
  const groups = new Map<string, SummaryRecord[]>();
  records.forEach((r) => {
    const id = r.membership.id;
    groups.set(id, [...(groups.get(id) ?? []), r]);
  });

  return [...groups.values()].map((list) => {
    const { id, name, role } = list[0].membership;
    const sum = (pick: (r: SummaryRecord) => number) =>
      list.reduce((total, r) => total + pick(r), 0);

    const rated = list.filter((r) => r.punctuality_rate !== null);
    const weight = rated.reduce((n, r) => n + r.attended, 0);
    const punctuality = weight
      ? Math.round(
          rated.reduce((n, r) => n + r.punctuality_rate! * r.attended, 0) /
            weight,
        )
      : undefined;

    const late = sum((r) => r.late);
    const lateSeconds = sum((r) => (r.avg_counted_late_seconds ?? 0) * r.late);

    return {
      id,
      name,
      role,
      initials: name.trim().slice(0, 2).toUpperCase(),
      color: "bg-primary" as ReportMember["color"],
      sessions: sum((r) => r.expected),
      punctuality,
      late,
      avgLateness: late ? `${Math.round(lateSeconds / late / 60)}m` : "",
      connectedScheduled: `${hours(sum((r) => r.connected_seconds))} / ${hours(
        sum((r) => r.scheduled_seconds),
      )}`,
      leftEarly: sum((r) => r.early_departures),
    } as ReportMember;
  });
};

type Options = { orgId?: string; isAdmin?: boolean };

export function useReportsData(
  period: ReportPeriod,
  { orgId, isAdmin }: Options,
) {
  const query = useApiQuery({
    queryKey: ["reports-summary", orgId, period],
    queryFn: async (): Promise<AdminReportsSummary> => {
      const res = await getSummary(orgId!, period);

      return {
        period,
        hours: [],
        punctuality: [],
        members: toMembers(res.data as SummaryRecord[]),
      };
    },
    options: { enabled: Boolean(orgId) && Boolean(isAdmin) },
  });

  const { mutateAsync, isPending } = useApiMutation<
    { recipient: Recipient },
    unknown
  >({
    mutationFn: ({ recipient }) => {
      if (!orgId) return Promise.reject(new Error("Missing orgId"));
      return postRecipient(orgId, recipient);
    },
    options: {},
  });

  return {
    summary: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    scheduleEmail: mutateAsync,
    isSchedulingEmail: isPending,
  };
}
