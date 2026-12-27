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

export interface ScheduleApiMembership {
  id?: string;
  role?: string;
  status?: string;
  user?: {
    name?: string;
  };
}

export type ScheduleApiRecord = {
  id: string | number;
  name?: string;
  kind?: string;
  target?: TargetKey;
  day?: number;
  day_key?: DayKey;
  days?: number[];
  date?: string;
  start?: number | string;
  end?: number | string;
  start_time?: string;
  end_time?: string;
  starts_on?: string;
  ends_on?: string;
  grace?: number;
  grace_minutes?: number;
  timezone?: string;
  member_name?: string;
  title?: string;
  membership?: ScheduleApiMembership | null;
};

export type ScheduleExceptionRecord = {
  id?: string | number;
  date: string;
  label?: string;
  name?: string;
  type?: string;
};

export type ScheduleSessionRecord = {
  id?: string | number;
  date?: string;
  start_at?: string;
  end_at?: string;
  grace_minutes?: number;
  target?: TargetKey;
  user_name?: string;
  member_name?: string;
};

export type CreateSchedulePayload = {
  target: TargetKey;
  start: string;
  end: string;
  grace_minutes: number;
  timezone: string;
  days: DayKey[];
};