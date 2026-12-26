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
  avatarFace?: string | null;
  avatarColor?: string | null;
}

export type ApiStudent = {
  id: string;
  status: string;
  user: {
    name: string;
    phone: string;
    avatar?: { color?: string | null; face?: string | null } | null;
  };
  teams?: { id: string; name: string }[];
  mentors?: unknown;
  last_seen_at: string | null;
  created_at: string;
};

export type Summary = {
  membership: { id: string };
  expected: number;
  late: number;
  connected_seconds: number;
  attendance_rate: number | null;
};
