export type CohortFilter = string;

export type StudentStatus =
  | "on_track"
  | "below_min"
  | "watching"
  | "under_review";

export type ApiMemberStatus =
  | "invited"
  | "active"
  | "suspended"
  | "deactivated";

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
  status: ApiMemberStatus;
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
  teams: {
    id: string;
    name: string;
  }[];
  mentors: {
    id: string;
    name: string;
  }[];
  last_seen_at: string | null;
  sessions_revoked_at?: string | null;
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

export type AttendanceRecord = {
  scheduled_session_id: string;
  attendance_session_id: string;
  membership: {
    id: string;
    name: string;
    role: "student" | "mentor" | "admin";
    phone: string;
  };
  schedule_name: string;
  local_date: string;
  starts_at: string;
  ends_at: string;
  timezone: string;
  status: "on_time" | "late" | "absent" | "partial" | "excused";
  counted_late_seconds: number | null;
  raw_late_seconds: number | null;
  connected_seconds: number;
  disconnected_seconds: number;
  break_seconds: number;
  idle_seconds: number;
  audio_seconds: number;
  video_seconds: number;
  early_leave_seconds: number;
  disconnect_count: number;
  first_join_at: string | null;
  last_leave_at: string | null;
  finalized: boolean;
  corrected: boolean;
};
