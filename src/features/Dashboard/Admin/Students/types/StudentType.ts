export type CohortFilter = "all" | "Frontend" | "Backend" | "UI/UX";

export type StudentStatus =
  | "on_track"
  | "below_min"
  | "watching"
  | "under_review";

export type AttendanceDayStatus = "on_time" | "late" | "absent" | "none";

export interface StudentItem {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  phone: string;
  cohort: Exclude<CohortFilter, "all">;
  mentor: string;
  attendanceRate: number;
  lateCount: number;
  connectedHours: number;
  status: StudentStatus;
  joinedDate: string;
  lastSeen: string;
  last4Weeks: AttendanceDayStatus[];
}
