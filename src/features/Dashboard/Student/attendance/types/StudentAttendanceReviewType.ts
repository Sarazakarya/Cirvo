export type AttendancePeriod = "this_month" | "last_month";

export type AttendanceStatusKey =
  | "on_time"
  | "late"
  | "absent"
  | "excused"
  | "partial";

export interface AttendanceKpiData {
  rate: number;
  onTime: number;
  late: number;
  absent: number;
  excused: number;
}

export interface CalendarDayCell {
  day: number | null;
  status: AttendanceStatusKey | "empty";
  isHighlighted?: boolean;
}

export interface RecentSessionItem {
  id: string;
  titleKey: string;
  dateLabel: string;
  status: AttendanceStatusKey;
  lateMinutes?: number;
  reviewRequestSent?: boolean;
}
