import type {
  FollowUp,
  FollowUpChip,
  MentorStatsData,
  NextSession,
  SessionStatus,
  TodaySession,
} from "..//types/MentorHomeTypes";

export const COHORT = "frontend";
export const SESSIONS_TODAY = 2;
export const STUDENTS_IN_COHORT = 8;

export const NEXT_SESSION: NextSession = {
  cohort: "frontend",
  start: "18:00",
  end: "22:00",
  room: "studioA",
  expected: 8,
  graceMinutes: 10,
  startsInMinutes: 25,
};

export const STATS: MentorStatsData = {
  presentNow: 5,
  total: 8,
  lateToday: 2,
  attendanceMonth: 96,
  minimumAttendance: 80,
  recordingsThisWeek: 3,
};

export const SESSION_STATUS_VARIANT: Record<SessionStatus, "success" | "info"> =
  {
    done: "success",
    next: "info",
  };

export const FOLLOW_UP_VARIANT: Record<
  FollowUpChip,
  "warning" | "danger" | "info"
> = {
  late: "warning",
  belowMinimum: "danger",
  underReview: "info",
};

export const TODAY_SESSIONS: TodaySession[] = [
  {
    id: "1",
    title: "officeHours",
    start: "14:00",
    end: "16:00",
    room: "mentorDesks",
    status: "done",
    barClass: "bg-[#ec4899]",
  },
  {
    id: "2",
    title: "frontendCohort",
    start: "18:00",
    end: "22:00",
    room: "studioA",
    status: "next",
    barClass: "bg-[#7c6cf0]",
  },
];

export const FOLLOW_UPS: FollowUp[] = [
  {
    id: "1",
    person: "sara",
    colorClass: "bg-[#2f7bff]",
    detail: "lateTwice",
    detailValues: { minutes: 12 },
    chip: "late",
  },
  {
    id: "2",
    person: "ziad",
    colorClass: "bg-[#64748b]",
    detail: "belowMinimum",
    detailValues: { percent: 74 },
    chip: "belowMinimum",
  },
  {
    id: "3",
    person: "mariam",
    colorClass: "bg-[#7c6cf0]",
    detail: "reviewRequest",
    detailValues: { date: "2026-11-28" },
    chip: "underReview",
  },
];
