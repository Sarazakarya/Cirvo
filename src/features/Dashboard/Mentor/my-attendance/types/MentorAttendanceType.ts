export type AttendanceDayStatus =
  | "on_time"
  | "late"
  | "absent"
  | "partial"
  | "excused"
  | "off";

export interface CalendarDayItem {
  day: number | null;
  status: AttendanceDayStatus;
  isSelected?: boolean;
}

export interface MentorSessionItem {
  id: string;
  title: string;
  date: string;
  status: Exclude<AttendanceDayStatus, "off">;
  lateMinutes?: number;
}
