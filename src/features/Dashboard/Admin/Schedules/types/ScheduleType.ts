export const DAY_KEYS = [
  "sat",
  "sun",
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
] as const;
export type DayKey = (typeof DAY_KEYS)[number];

export type FilterKey = "everyone" | "mentors" | "students";
export type EventColor = "purple" | "blue" | "teal" | "pink" | "orange";

export type TargetKey =
  | "frontendCohort"
  | "backendCohort"
  | "uxStudio"
  | "eveningTrack"
  | "officeHours"
  | "dataReview"
  | "labReview";

export interface ScheduleEvent {
  id: string;
  target?: TargetKey;
  role?: string;
  memberName?: string;
  title?: string;
  day: number;
  start: number;
  end: number;
  grace: number;
  startsOn?: string;
  endsOn?: string;
}

export interface WeekDay {
  key: DayKey;
  date: number;
}
