"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getScheduleExceptions,
  getSchedules,
  getScheduleSessions,
  postSchedule,
  toScheduleEvents,
  type ScheduleApiRecord,
  type ScheduleExceptionRecord,
  type ScheduleSessionRecord,
} from "../api/schedules";
import { INITIAL_EVENTS } from "../data/schedules";
import type { ScheduleValues } from "../schema/createScheduleSchema";
import {
  DAY_KEYS,
  type DayKey,
  type FilterKey,
  type ScheduleEvent,
  type TargetKey,
} from "../types/ScheduleType";
import { getTarget, toHours } from "../utils/scheduleHelpers";

const buildLocalEvents = (values: ScheduleValues): ScheduleEvent[] =>
  values.days.map((dayKey) => ({
    id: `${Date.now()}-${dayKey}`,
    target: values.target as TargetKey,
    day: Math.max(0, DAY_KEYS.indexOf(dayKey as DayKey)),
    start: toHours(values.start),
    end: toHours(values.end),
    grace: values.grace,
  }));

const extractArray = <T>(raw: unknown, keys: string[] = ["data"]): T[] => {
  const unwrapped =
    raw && typeof raw === "object" && "data" in raw && !Array.isArray(raw)
      ? (raw as { data?: unknown }).data
      : raw;

  if (Array.isArray(unwrapped)) return unwrapped as T[];

  if (raw && typeof raw === "object") {
    const obj = raw as Record<string, unknown>;
    for (const key of keys) {
      if (Array.isArray(obj[key])) return obj[key] as T[];
    }
  }
  return [];
};

const extractCreatedRecords = (res: unknown): ScheduleApiRecord[] => {
  const axiosData =
    res && typeof res === "object" && "data" in res
      ? (res as { data?: unknown }).data
      : res;

  const list = extractArray<ScheduleApiRecord>(axiosData, [
    "data",
    "schedules",
  ]);
  if (list.length > 0) return list;

  if (
    axiosData &&
    typeof axiosData === "object" &&
    "id" in axiosData &&
    ("target" in axiosData || "start_time" in axiosData || "name" in axiosData)
  ) {
    return [axiosData as ScheduleApiRecord];
  }

  return [];
};

const useSchedulesBoard = (orgId?: string) => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<FilterKey>("everyone");
  const [fallbackEvents, setFallbackEvents] =
    useState<ScheduleEvent[]>(INITIAL_EVENTS);
  const [dialogOpen, setDialogOpen] = useState(false);

  const queryKey = ["schedules", orgId ?? "default"];
  const exceptionsKey = ["schedules-exceptions", orgId ?? "default"];
  const sessionsKey = ["schedules-sessions", orgId ?? "default"];

  const schedulesQuery = useQuery({
    queryKey,
    queryFn: () => getSchedules(orgId),
    enabled: Boolean(orgId),
  });

  const exceptionsQuery = useQuery({
    queryKey: exceptionsKey,
    queryFn: () => getScheduleExceptions(orgId!),
    enabled: Boolean(orgId),
  });

  const sessionsQuery = useQuery({
    queryKey: sessionsKey,
    queryFn: () => getScheduleSessions(orgId!),
    enabled: Boolean(orgId),
  });

  const rawSchedules = extractArray<ScheduleApiRecord>(schedulesQuery.data, [
    "data",
    "schedules",
  ]);
  const apiEvents = rawSchedules.flatMap(toScheduleEvents);

  const events = !orgId || schedulesQuery.isError ? fallbackEvents : apiEvents;

  const exceptions = extractArray<ScheduleExceptionRecord>(
    exceptionsQuery.data,
    ["data", "exceptions"],
  );

  const sessions = extractArray<ScheduleSessionRecord>(sessionsQuery.data, [
    "data",
    "sessions",
  ]);

  const createMutation = useMutation({
    mutationFn: (values: ScheduleValues) => postSchedule(values, orgId),
    onSuccess: async (res, values) => {
      const createdRecords = extractCreatedRecords(res);
      const createdEvents =
        createdRecords.length > 0
          ? createdRecords.flatMap(toScheduleEvents)
          : buildLocalEvents(values);

      queryClient.setQueryData(queryKey, (old: unknown) => {
        const prevList = extractArray<ScheduleApiRecord>(old, [
          "data",
          "schedules",
        ]);
        const nextRecords: ScheduleApiRecord[] =
          createdRecords.length > 0
            ? createdRecords
            : createdEvents.map((ev) => ({
                id: ev.id,
                target: ev.target,
                day: ev.day,
                start: ev.start,
                end: ev.end,
                grace: ev.grace,
              }));

        if (Array.isArray(old)) return [...prevList, ...nextRecords];
        if (old && typeof old === "object") {
          return { ...(old as object), data: [...prevList, ...nextRecords] };
        }
        return { data: nextRecords };
      });

      setFallbackEvents((current) => [...current, ...createdEvents]);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey }),
        queryClient.invalidateQueries({ queryKey: exceptionsKey }),
        queryClient.invalidateQueries({ queryKey: sessionsKey }),
      ]);
      setDialogOpen(false);
    },
    onError: (err) => {
      console.error("CREATE SCHEDULE ERROR:", err);
    },
  });

  const visibleEvents = events.filter((event) => {
    if (filter === "everyone") return true;
    if (event.role) {
      const normalized = event.role.toLowerCase();
      return filter === "mentors"
        ? normalized.includes("mentor")
        : normalized.includes("student");
    }
    return event.target ? getTarget(event.target).audience === filter : true;
  });

  const addSchedule = async (values: ScheduleValues) => {
    await createMutation.mutateAsync(values);
  };

  return {
    filter,
    setFilter,
    visibleEvents,
    exceptions,
    sessions,
    dialogOpen,
    setDialogOpen,
    addSchedule,
    isLoadingSchedules: Boolean(orgId) && schedulesQuery.isPending,
    isCreatingSchedule: createMutation.isPending,
    createError: createMutation.error,
  };
};

export default useSchedulesBoard;
