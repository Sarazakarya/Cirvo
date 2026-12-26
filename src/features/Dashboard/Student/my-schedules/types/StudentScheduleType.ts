export type ScheduleWeekKey = "thisWeek" | "nextWeek";

export type ScheduleEventTone = "cohort" | "office" | "review";

export interface StudentScheduleEvent {
  id: string;
  week: ScheduleWeekKey;
  dayIndex: number;
  startHour: number;
  durationHours: number;
  titleKey: string;
  timeRange: string;
  locationKey: string;
  tone: ScheduleEventTone;
}

export type ScheduledSession = {
  id: string;
  local_date: string;
  starts_at: string;
  ends_at: string;
  state: "scheduled" | "excused" | "cancelled";
  room: { id: string; name: string } | null;
};

export type ScheduleDay = {
  date: string;
  name: string;
  label: string;
  isToday: boolean;
};

export type ScheduleEvent = {
  id: string;
  dayIndex: number;
  startHour: number;
  durationHours: number;
  timeRange: string;
  room: string;
};
