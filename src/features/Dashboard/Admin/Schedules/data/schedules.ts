
import type { EventColor, FilterKey, ScheduleEvent, TargetKey } from "../types/ScheduleType";

export const FIRST_HOUR = 9;
export const LAST_HOUR = 21;
export const HOUR_HEIGHT = 56;

export const HOURS = Array.from(
  { length: LAST_HOUR - FIRST_HOUR },
  (_, index) => FIRST_HOUR + index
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

export const INITIAL_EVENTS: ScheduleEvent[] = [
  { id: "1", target: "frontendCohort", day: 0, start: 9, end: 13, grace: 10 },
  { id: "2", target: "officeHours", day: 0, start: 14, end: 16, grace: 10 },
  { id: "3", target: "frontendCohort", day: 1, start: 9, end: 13, grace: 10 },
  { id: "4", target: "uxStudio", day: 1, start: 13, end: 17, grace: 10 },
  { id: "5", target: "backendCohort", day: 2, start: 10, end: 14, grace: 10 },
  { id: "6", target: "officeHours", day: 2, start: 14, end: 16, grace: 10 },
  { id: "7", target: "backendCohort", day: 3, start: 9, end: 13, grace: 10 },
  { id: "8", target: "dataReview", day: 3, start: 15, end: 16, grace: 10 },
  { id: "9", target: "eveningTrack", day: 3, start: 18, end: 22, grace: 10 },
  { id: "10", target: "uxStudio", day: 4, start: 12, end: 16, grace: 10 },
  { id: "11", target: "eveningTrack", day: 4, start: 18, end: 22, grace: 10 },
  { id: "12", target: "labReview", day: 5, start: 11, end: 13, grace: 10 },
];

export const HOLIDAYS = [{ day: 5, start: 14, end: 17 }];
