export type AttendanceRowStatus =
  | "on_time"
  | "excused"
  | "late"
  | "absent"
  | "partial";

export interface StudentAttendanceItem {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  role: string;
  schedule: string;
  firstJoin: string;
  latenessMinutes: number | null;
  connectedDuration: string;
  status: AttendanceRowStatus;
  requestedEdit?: boolean;
}
