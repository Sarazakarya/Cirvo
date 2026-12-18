export type TeamKey = "frontend" | "backend" | "uiux";
export type RoomKey = "studioA" | "mentorDesks";
export type SessionStatus = "done" | "next";
export type FollowUpChip = "late" | "belowMinimum" | "underReview";
export type FollowUpDetail = "lateTwice" | "belowMinimum" | "reviewRequest";

export interface NextSession {
  cohort: TeamKey;
  start: string;
  end: string;
  room: RoomKey;
  expected: number;
  graceMinutes: number;
  startsInMinutes: number;
}

export interface MentorStatsData {
  presentNow: number;
  total: number;
  lateToday: number;
  attendanceMonth: number;
  minimumAttendance: number;
  recordingsThisWeek: number;
}

export interface TodaySession {
  id: string;
  title: "officeHours" | "frontendCohort";
  start: string;
  end: string;
  room: RoomKey;
  status: SessionStatus;
  barClass: string;
}

export interface FollowUp {
  id: string;
  person: string;
  colorClass: string;
  detail: FollowUpDetail;
  detailValues: Record<string, string | number>;
  chip: FollowUpChip;
}
