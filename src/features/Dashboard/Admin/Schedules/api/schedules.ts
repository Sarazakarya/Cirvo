import apiClient from "@/services/ApiClient";
import type { ScheduleValues } from "../schema/createScheduleSchema";
import {
  DAY_KEYS,
  type CreateSchedulePayload,
  type DayKey,
  type ScheduleApiRecord,
  type ScheduleExceptionRecord,
  type ScheduleSessionRecord,
  type ScheduleEvent,
  type TargetKey,
} from "../types/ScheduleType";
import { toHours } from "../utils/scheduleHelpers";

export type {
  ScheduleApiRecord,
  ScheduleExceptionRecord,
  ScheduleSessionRecord,
} from "../types/ScheduleType";

const toHourNumber = (
  value: number | string | null | undefined,
  fallback: number,
): number => {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : fallback;
  }
  if (typeof value === "string" && value.trim()) {
    const parsed = toHours(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
};

const resolveSchedulePath = (orgId?: string) =>
  orgId ? `/orgs/${orgId}/schedules` : "/schedules";

const resolveRoleLabel = (record: ScheduleApiRecord): string | undefined => {
  const role = record.membership?.role;
  if (!role) return undefined;
  return role.charAt(0).toUpperCase() + role.slice(1);
};

export const toScheduleEvents = (
  record: ScheduleApiRecord,
): ScheduleEvent[] => {
  const days =
    Array.isArray(record.days) && record.days.length > 0
      ? record.days
      : typeof record.day === "number"
        ? [record.day]
        : record.day_key
          ? [Math.max(0, DAY_KEYS.indexOf(record.day_key))]
          : [0];

  const start = toHourNumber(record.start_time ?? record.start, 9);
  const end = toHourNumber(record.end_time ?? record.end, 10);
  const grace = record.grace_minutes ?? record.grace ?? 10;
  const role = resolveRoleLabel(record);
  const memberName =
    record.membership?.user?.name ?? record.member_name ?? record.name;
  const title =
    record.title ??
    (role && memberName
      ? `${role}, ${memberName}`
      : (memberName ?? role ?? record.target));

  return days.map((dayIndex, idx) => ({
    id: `${String(record.id)}-d${dayIndex}-${idx}`,
    target: record.target,
    role,
    memberName,
    title,
    day: Number.isFinite(dayIndex) ? dayIndex : 0,
    start,
    end,
    grace,
    startsOn: record.starts_on,
    endsOn: record.ends_on,
  }));
};

export const toScheduleEvent = (record: ScheduleApiRecord): ScheduleEvent =>
  toScheduleEvents(record)[0];

export const getSchedules = (orgId?: string) =>
  apiClient.get<
    | ScheduleApiRecord[]
    | { data?: ScheduleApiRecord[]; schedules?: ScheduleApiRecord[] }
  >(resolveSchedulePath(orgId));

export const postSchedule = (values: ScheduleValues, orgId?: string) => {
  const payload: CreateSchedulePayload = {
    target: values.target as TargetKey,
    start: values.start,
    end: values.end,
    grace_minutes: values.grace,
    timezone: values.timezone,
    days: values.days as DayKey[],
  };

  return apiClient.post<
    | ScheduleApiRecord
    | ScheduleApiRecord[]
    | { data?: ScheduleApiRecord | ScheduleApiRecord[] }
  >(resolveSchedulePath(orgId), payload);
};

export const getScheduleExceptions = (
  orgId: string,
  params?: { from?: string; to?: string },
) =>
  apiClient.get<
    ScheduleExceptionRecord[] | { data?: ScheduleExceptionRecord[] }
  >(`/orgs/${orgId}/schedules/exceptions`, { params });

export const getScheduleSessions = (
  orgId: string,
  params?: { from?: string; to?: string },
) =>
  apiClient.get<ScheduleSessionRecord[] | { data?: ScheduleSessionRecord[] }>(
    `/orgs/${orgId}/schedules/sessions`,
    { params },
  );
