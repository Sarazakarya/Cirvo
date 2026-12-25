"use client";

import { useState } from "react";
import { isAxiosError } from "axios";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useAlert } from "@/shared/hooks/useAlert";
import type { ApiErrorResponse } from "@/shared/types/api-error-response";
import {
  addReportRecipient,
  getAttendanceDashboard,
  getAttendanceSummary,
  updateReportSettings,
  type ReportRecipientPayload,
  type ReportSettings,
} from "../api/reports";
import type {
  AdminReportsSummary,
  HoursData,
  PunctualityData,
  ReportFilters,
  ReportMember,
  ReportPeriod,
} from "../types/report";

interface UseAdminReportsOptions {
  orgId?: string;
  isAdmin?: boolean;
  filters?: ReportFilters;
}

export interface ScheduleReportEmailInput {
  recipient: ReportRecipientPayload;
  settings?: ReportSettings;
}

type JsonRecord = Record<string, unknown>;

const emptySummary = (period: ReportPeriod): AdminReportsSummary => ({
  period,
  hours: [],
  punctuality: [],
  members: [],
});

const toRecord = (value: unknown): JsonRecord | null =>
  value && typeof value === "object" && !Array.isArray(value)
    ? (value as JsonRecord)
    : null;

const pickString = (
  record: JsonRecord | null,
  keys: string[],
): string | undefined => {
  if (!record) return undefined;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number" && Number.isFinite(value)) {
      return String(value);
    }
  }
  return undefined;
};

const pickNumber = (
  record: JsonRecord | null,
  keys: string[],
): number | undefined => {
  if (!record) return undefined;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (
      typeof value === "string" &&
      value.trim() !== "" &&
      Number.isFinite(Number(value))
    ) {
      return Number(value);
    }
  }
  return undefined;
};

const toInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "—";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
};

const toPeriod = (value: unknown, fallback: ReportPeriod): ReportPeriod => {
  if (value === "day" || value === "daily") return "daily";
  if (value === "week" || value === "weekly") return "weekly";
  if (value === "month" || value === "monthly") return "monthly";
  return fallback;
};

const normalizeMember = (raw: unknown, index: number): ReportMember | null => {
  const record = toRecord(raw);
  if (!record) return null;

  const user =
    toRecord(record.user) ??
    toRecord(record.member) ??
    toRecord(record.employee);

  const name =
    pickString(record, ["name", "full_name", "user_name", "email"]) ??
    pickString(user, ["name", "full_name", "email"]) ??
    "";

  const id =
    pickString(record, ["id", "user_id", "member_id"]) ??
    pickString(user, ["id", "user_id"]) ??
    `member-${index}`;

  const role =
    pickString(record, ["role", "role_name", "position"]) ??
    pickString(user, ["role", "role_name"]) ??
    "student";

  const connected = pickString(record, [
    "connected",
    "connected_hours",
    "attended_hours",
  ]);

  const punctualityRaw = pickNumber(record, [
    "punctuality",
    "punctuality_rate",
    "punctuality_percentage",
    "on_time_rate",
  ]);

  const sessionsNumber = pickNumber(record, [
    "sessions",
    "sessions_count",
    "total_sessions",
    "attended_sessions",
  ]);

  return {
    id,
    name: name || id,
    initials: pickString(record, ["initials"]) ?? toInitials(name || id),
    color:
      pickString(record, ["color", "avatar_color"]) ??
      pickString(user, ["color", "avatar_color"]) ??
      "var(--color-brand)",
    role,
    team:
      pickString(record, ["team", "team_name", "department"]) ??
      pickString(toRecord(record.team), ["name"]),
    workspace:
      pickString(record, ["workspace", "workspace_name", "room"]) ??
      pickString(toRecord(record.workspace), ["name"]),
    sessions: sessionsNumber ?? pickString(record, ["sessions"]) ?? 0,
    punctuality:
      punctualityRaw === undefined
        ? null
        : Math.min(100, Math.max(0, punctualityRaw)),
    late: pickNumber(record, ["late", "late_count", "lates_count"]),
    connected,
    disconnected: pickNumber(record, ["disconnected", "disconnected_count"]),
    avgLateness: pickString(record, ["avgLateness", "avg_lateness"]) ?? "0m",
    connectedScheduled:
      pickString(record, ["connectedScheduled", "connected_scheduled"]) ??
      connected ??
      "0h",
    leftEarly:
      pickNumber(record, [
        "leftEarly",
        "left_early",
        "disconnects",
        "disconnects_count",
      ]) ?? 0,
  };
};

const normalizeHours = (raw: unknown): HoursData[] => {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item, idx) => {
      const record = toRecord(item);
      if (!record) return null;
      return {
        label:
          pickString(record, ["label", "date", "day", "name"]) ?? `#${idx + 1}`,
        scheduled: pickNumber(record, ["scheduled", "scheduled_hours"]) ?? 0,
        connected: pickNumber(record, ["connected", "connected_hours"]) ?? 0,
      };
    })
    .filter((item): item is HoursData => item !== null);
};

const normalizePunctuality = (raw: unknown): PunctualityData[] => {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item, idx) => {
      const record = toRecord(item);
      if (!record) return null;
      return {
        label:
          pickString(record, ["label", "date", "day", "name"]) ?? `#${idx + 1}`,
        value: pickNumber(record, ["value", "punctuality", "rate"]) ?? 0,
      };
    })
    .filter((item): item is PunctualityData => item !== null);
};

const MEMBER_ARRAY_KEYS = [
  "members",
  "rows",
  "users",
  "items",
  "attendees",
  "employees",
  "staff",
  "records",
  "team_members",
  "attendance",
  "data",
];

const findMembersDeep = (node: unknown, depth = 0): ReportMember[] => {
  if (depth > 4 || !node) return [];

  if (Array.isArray(node)) {
    const normalized = node
      .map((item, idx) => normalizeMember(item, idx))
      .filter((item): item is ReportMember => item !== null);
    if (normalized.length > 0) return normalized;
  }

  const record = toRecord(node);
  if (!record) return [];

  for (const key of MEMBER_ARRAY_KEYS) {
    const value = record[key];
    if (Array.isArray(value) && value.length > 0) {
      const normalized = value
        .map((item, idx) => normalizeMember(item, idx))
        .filter((item): item is ReportMember => item !== null);
      if (normalized.length > 0) return normalized;
    }
  }

  for (const value of Object.values(record)) {
    if (value && typeof value === "object") {
      const nested = findMembersDeep(value, depth + 1);
      if (nested.length > 0) return nested;
    }
  }

  return [];
};

const unwrapSummary = (
  raw: unknown,
  period: ReportPeriod,
): AdminReportsSummary => {
  const rootRecord = toRecord(raw);
  const candidates: unknown[] = [
    raw,
    rootRecord?.data,
    toRecord(rootRecord?.data)?.data,
    toRecord(rootRecord?.data)?.report,
    toRecord(rootRecord?.data)?.summary,
    rootRecord?.report,
    rootRecord?.summary,
  ];

  let members: ReportMember[] = [];
  let hours: HoursData[] = [];
  let punctuality: PunctualityData[] = [];
  let resolvedPeriod = period;

  for (const candidate of candidates) {
    if (members.length === 0) {
      members = findMembersDeep(candidate);
    }

    const record = toRecord(candidate);
    if (!record) continue;

    resolvedPeriod = toPeriod(record.period, resolvedPeriod);

    if (hours.length === 0) {
      const foundHours = normalizeHours(
        record.hours ?? record.hours_series ?? record.scheduled_hours,
      );
      if (foundHours.length > 0) hours = foundHours;
    }

    if (punctuality.length === 0) {
      const foundPunctuality = normalizePunctuality(
        record.punctuality ?? record.punctuality_series,
      );
      if (foundPunctuality.length > 0) punctuality = foundPunctuality;
    }
  }

  return {
    period: resolvedPeriod,
    hours,
    punctuality,
    members,
  };
};

export const useReportsData = (
  period: ReportPeriod,
  options: UseAdminReportsOptions = {},
) => {
  const { showAlert } = useAlert();
  const { orgId, isAdmin = true, filters } = options;
  const [scheduleError, setScheduleError] = useState<unknown>(null);
  const canFetch = Boolean(isAdmin && orgId);

  const summaryQuery = useApiQuery<AdminReportsSummary>({
    queryKey: ["attendance-summary", orgId ?? "missing-org", period],
    queryFn: async () => {
      if (!canFetch || !orgId) return emptySummary(period);

      const [summaryRes, dashboardRes] = await Promise.all([
        getAttendanceSummary(orgId, period, filters),
        getAttendanceDashboard(orgId),
      ]);

      if (process.env.NODE_ENV !== "production") {
        console.debug("[useReportsData] summaryRes:", summaryRes);
        console.debug("[useReportsData] dashboardRes:", dashboardRes);
      }

      const summaryData = unwrapSummary(summaryRes, period);
      const dashboardData = unwrapSummary(dashboardRes, period);

      return {
        period,
        hours: summaryData.hours.length
          ? summaryData.hours
          : dashboardData.hours,
        punctuality: summaryData.punctuality.length
          ? summaryData.punctuality
          : dashboardData.punctuality,
        members: summaryData.members.length
          ? summaryData.members
          : dashboardData.members,
      };
    },
    options: {
      enabled: canFetch,
    },
  });

  const { isPending: isSchedulingEmail, mutateAsync: mutateEmailAsync } =
    useApiMutation<
      ScheduleReportEmailInput,
      { recipient: unknown; settings?: unknown }
    >({
      mutationFn: async ({ recipient, settings }) => {
        if (!isAdmin || !orgId) {
          throw new Error("UNAUTHORIZED_ADMIN_ONLY");
        }

        const settingsResult = settings
          ? await updateReportSettings(orgId, settings)
          : undefined;
        const recipientResult = await addReportRecipient(orgId, recipient);

        return {
          recipient: recipientResult,
          settings: settingsResult,
        };
      },
      options: {
        onSuccess: () => {
          setScheduleError(null);
          showAlert("success", "Report schedule updated");
        },
        onError: (error) => {
          setScheduleError(error);
          const message = isAxiosError<ApiErrorResponse>(error)
            ? (error.response?.data?.message ?? "Failed to schedule report")
            : "Failed to schedule report";
          showAlert("error", message);
        },
      },
    });

  const scheduleEmail = async (payload: ScheduleReportEmailInput) => {
    if (!isAdmin || !orgId) {
      const err = new Error("UNAUTHORIZED_ADMIN_ONLY");
      setScheduleError(err);
      showAlert("error", err.message);
      throw err;
    }

    setScheduleError(null);
    return mutateEmailAsync(payload);
  };

  const filteredMembers = (summaryQuery.data?.members ?? []).filter(
    (member) => {
      if (!filters) return true;
      if (filters.role && member.role !== filters.role) return false;
      if (filters.team && member.team !== filters.team) return false;
      if (filters.workspace && member.workspace !== filters.workspace) {
        return false;
      }
      return true;
    },
  );

  return {
    summary: canFetch
      ? {
          ...(summaryQuery.data ?? emptySummary(period)),
          members: filteredMembers,
        }
      : emptySummary(period),
    isLoading: canFetch && summaryQuery.isPending,
    isError: canFetch && summaryQuery.isError,
    error: canFetch ? summaryQuery.error : null,
    refetch: summaryQuery.refetch,
    scheduleEmail,
    isSchedulingEmail,
    scheduleEmailError: scheduleError,
  };
};
