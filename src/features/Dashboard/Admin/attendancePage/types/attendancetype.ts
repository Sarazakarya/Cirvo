export type AttendanceStatus = "onTime" | "late" | "absent" | "partial" | "excused" | "pending";
export type TeamKey = "frontend" | "backend" | "uiux";
export type MemberRole = "mentor" | "student";

export interface AttendanceRow {
  id: string;
  person: string; 
  colorClass: string;
  role: MemberRole;
  team: TeamKey;
  start: string; 
  end: string; 
  firstJoin: string | null;
  lateness: number;
  connectedMin: number; 
  disconnects: number;
  status: AttendanceStatus;
}

export interface AttendanceFilters {
  date: string; 
  team: TeamKey | "all";
  role: MemberRole | "all";
  status: AttendanceStatus | "all";
}

export type StatusChipVariant =
  | "success"
  | "info"
  | "warning"
  | "neutral"
  | "danger"
  | "purple";

  export interface Filters {
  date: string;
  team: "all" | TeamKey;
  role: "all" | MemberRole;
  status: "all" | AttendanceStatus;
}