export type CohortFilter = string;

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
  cohort: string;
  mentor: string;
  attendanceRate: number;
  hasRate: boolean;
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
  role: "admin" | "mentor" | "student";
  status: "invited" | "active" | "suspended" | "deactivated";
  user: {
    id: string;
    name: string;
    phone: string;
    avatar?: {
      color?: string | null;
      face?: string | null;
      skin?: string | null;
      hair?: string | null;
      hair_color?: string | null;
    } | null;
  };
  teams?: {
    id: string;
    name: string;
  }[];
  mentors?: string | null;
  last_seen_at: string | null;
  created_at: string;
};

export type Summary = {
  membership: {
    id: string;
  };
  expected: number;
  late: number;
  connected_seconds: number;
  attendance_rate: number | null;
};
