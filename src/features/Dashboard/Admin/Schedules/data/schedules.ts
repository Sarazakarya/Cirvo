import type {
  EventColor,
  FilterKey,
  ScheduleEvent,
  TargetKey,
} from "../types/ScheduleType";

export const FIRST_HOUR = 9;
export const LAST_HOUR = 22; // يعرض حتى 10 PM (اجعلها 23 لإظهار صف 10 PM بالكامل)
export const HOUR_HEIGHT = 56;

export const HOURS = Array.from(
  { length: Math.max(0, LAST_HOUR - FIRST_HOUR) },
  (_, index) => FIRST_HOUR + index,
);

export const FILTERS: FilterKey[] = ["everyone", "mentors", "students"];

export const TARGETS: {
  key: TargetKey;
  audience: "mentors" | "students";
  color: EventColor;
}[] = [
  { key: "frontendCohort", audience: "students", color: "purple" },
  { key: "backendCohort", audience: "students", color: "blue" },
  { key: "uxStudio", audience: "students", color: "teal" },
  { key: "eveningTrack", audience: "students", color: "purple" },
  { key: "officeHours", audience: "mentors", color: "pink" },
  { key: "dataReview", audience: "mentors", color: "orange" },
  { key: "labReview", audience: "mentors", color: "pink" },
];

export const COLOR_CLASSES: Record<EventColor, string> = {
  purple: "bg-brand",
  blue: "bg-info",
  teal: "bg-teal-700",
  pink: "bg-pink-500",
  orange: "bg-warning",
};

export const TIMEZONES = [
  "Africa/Cairo",
  "Asia/Riyadh",
  "Asia/Dubai",
  "Europe/London",
];

export const INITIAL_EVENTS: ScheduleEvent[] = [];

export interface ScheduleHoliday {
  day: number;
  start: number;
  end: number;
  label?: string;
}

export const HOLIDAYS: ScheduleHoliday[] = [];
