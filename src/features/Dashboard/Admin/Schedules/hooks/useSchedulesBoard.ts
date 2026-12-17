"use client";

import { useState } from "react";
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

// All the state of the page: selected tab, the sessions and the dialog
const useSchedulesBoard = () => {
  const [filter, setFilter] = useState<FilterKey>("everyone");
  const [events, setEvents] = useState<ScheduleEvent[]>(INITIAL_EVENTS);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Everyone = all, Mentors / Students = only their sessions
  const visibleEvents = events.filter(
    (event) => filter === "everyone" || getTarget(event.target).audience === filter,
  );

  const addSchedule = (values: ScheduleValues) => {
    // TODO: call the create-schedule API here
    // One session for every day the user selected
    const newEvents: ScheduleEvent[] = values.days.map((dayKey) => ({
      id: `${Date.now()}-${dayKey}`,
      target: values.target as TargetKey,
      day: DAY_KEYS.indexOf(dayKey as DayKey),
      start: toHours(values.start),
      end: toHours(values.end),
      grace: values.grace,
    }));

    setEvents((current) => [...current, ...newEvents]);
    setDialogOpen(false);
  };

  return { filter, setFilter, visibleEvents, dialogOpen, setDialogOpen, addSchedule };
};

export default useSchedulesBoard;
