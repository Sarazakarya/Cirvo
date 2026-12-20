import {
  AttendanceKpiData,
  AttendancePeriod,
  CalendarDayCell,
  RecentSessionItem,
} from "../types/StudentAttendanceReviewType";

export const ATTENDANCE_KPI_BY_PERIOD: Record<AttendancePeriod, AttendanceKpiData> = {
  this_month: {
    rate: 92,
    onTime: 17,
    late: 2,
    absent: 1,
    excused: 1,
  },
  last_month: {
    rate: 88,
    onTime: 15,
    late: 3,
    absent: 2,
    excused: 1,
  },
};

export const DECEMBER_CALENDAR_DAYS: CalendarDayCell[] = [
  { day: 1, status: "on_time" },
  { day: 2, status: "on_time", isHighlighted: true },
  { day: 3, status: "on_time" },
  { day: 4, status: "late" },
  { day: 5, status: "on_time" },
  { day: 6, status: "on_time" },
  { day: 7, status: "on_time" },

  { day: 8, status: "on_time" },
  { day: 9, status: "on_time" },
  { day: 10, status: "absent" },
  { day: 11, status: "on_time" },
  { day: 12, status: "on_time" },
  { day: 13, status: "excused" },
  { day: 14, status: "on_time" },

  { day: 15, status: "on_time" },
  { day: 16, status: "late" },
  { day: 17, status: "on_time" },
  { day: 18, status: "on_time" },
  { day: 19, status: "on_time" },
  { day: 20, status: "on_time" },
  { day: 21, status: "partial" },

  { day: 22, status: "on_time" },
  { day: 23, status: "on_time" },
  { day: 24, status: "on_time" },
  { day: 25, status: "empty" },
  { day: 26, status: "empty" },
  { day: 27, status: "empty" },
  { day: 28, status: "empty" },

  { day: 29, status: "empty" },
  { day: 30, status: "empty" },
  { day: 31, status: "empty" },
  { day: null, status: "empty" },
  { day: null, status: "empty" },
  { day: null, status: "empty" },
  { day: null, status: "empty" },
];

export const INITIAL_RECENT_SESSIONS: RecentSessionItem[] = [
  {
    id: "sess-1",
    titleKey: "cohortJoin858",
    dateLabel: "Nov 29",
    status: "on_time",
  },
  {
    id: "sess-2",
    titleKey: "cohortJoin912",
    dateLabel: "Nov 28",
    status: "late",
    lateMinutes: 2,
    reviewRequestSent: true,
  },
  {
    id: "sess-3",
    titleKey: "projectReview603",
    dateLabel: "Nov 26",
    status: "on_time",
  },
  {
    id: "sess-4",
    titleKey: "cohortConnected140",
    dateLabel: "Nov 25",
    status: "partial",
  },
  {
    id: "sess-5",
    titleKey: "cohortNoJoin",
    dateLabel: "Nov 24",
    status: "absent",
  },
];
