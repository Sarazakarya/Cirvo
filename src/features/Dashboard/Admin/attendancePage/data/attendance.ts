import { AttendanceRow, AttendanceStatus, MemberRole, StatusChipVariant, TeamKey } from "../types/attendancetype";

export const STATUS_ORDER: AttendanceStatus[] = ["onTime", "late", "absent", "partial", "excused", "pending"];

export const TEAMS: TeamKey[] = ["frontend", "backend", "uiux"];
export const ROLES: MemberRole[] = ["mentor", "student"];


export const STATUS_VARIANT: Record<AttendanceStatus, StatusChipVariant> = {
  onTime: "success",
  late: "warning",
  absent: "danger",
  partial: "purple",
  excused: "info",
  pending: "neutral",
};


export const csv_status: Record<AttendanceStatus, string> = {
  onTime: "ontime",
  late: "late",
  absent: "absent",
  partial: "partial",
  excused: "excused",
  pending: "pending",
};

export const attendance_rows: AttendanceRow[] = [
  { id: "1", person: "omar", colorClass: "bg-[#7c6cf0]", role: "mentor", team: "frontend", start: "09:00", end: "15:00", firstJoin: "08:55", lateness: 0, connectedMin: 342, disconnects: 2, status: "onTime" },
  { id: "2", person: "sara", colorClass: "bg-[#2f7bff]", role: "student", team: "frontend", start: "09:00", end: "15:00", firstJoin: "09:08", lateness: 3, connectedMin: 311, disconnects: 0, status: "late" },
  { id: "3", person: "youssef", colorClass: "bg-[#0891b2]", role: "student", team: "backend", start: "10:00", end: "15:00", firstJoin: "10:00", lateness: 0, connectedMin: 268, disconnects: 0, status: "onTime" },
  { id: "4", person: "laila", colorClass: "bg-[#a0522d]", role: "mentor", team: "uiux", start: "10:00", end: "15:00", firstJoin: "10:20", lateness: 15, connectedMin: 200, disconnects: 5, status: "pending" },
  { id: "5", person: "karim", colorClass: "bg-[#b91c1c]", role: "student", team: "backend", start: "10:00", end: "15:00", firstJoin: "10:25", lateness: 20, connectedMin: 177, disconnects: 1, status: "late" },
  { id: "6", person: "nour", colorClass: "bg-[#047857]", role: "student", team: "uiux", start: "15:00", end: "20:00", firstJoin: "15:00", lateness: 0, connectedMin: 250, disconnects: 0, status: "onTime" },
  { id: "7", person: "hany", colorClass: "bg-[#0e7490]", role: "mentor", team: "uiux", start: "13:00", end: "18:00", firstJoin: "13:12", lateness: 7, connectedMin: 238, disconnects: 1, status: "late" },
  { id: "8", person: "mariam", colorClass: "bg-[#7c6cf0]", role: "student", team: "frontend", start: "14:00", end: "19:00", firstJoin: null, lateness: 0, connectedMin: 0, disconnects: 0, status: "excused" },
  { id: "9", person: "ahmedSamir", colorClass: "bg-[#2f7bff]", role: "student", team: "backend", start: "14:00", end: "19:00", firstJoin: "14:00", lateness: 0, connectedMin: 164, disconnects: 0, status: "onTime" },
  { id: "10", person: "farida", colorClass: "bg-[#a0522d]", role: "student", team: "uiux", start: "18:00", end: "22:00", firstJoin: "17:55", lateness: 0, connectedMin: 224, disconnects: 0, status: "onTime" },
  { id: "11", person: "ziad", colorClass: "bg-[#0f172a]", role: "student", team: "backend", start: "18:00", end: "22:00", firstJoin: "18:15", lateness: 10, connectedMin: 205, disconnects: 1, status: "late" },
  { id: "12", person: "salma", colorClass: "bg-[#047857]", role: "student", team: "frontend", start: "20:00", end: "23:00", firstJoin: null, lateness: 0, connectedMin: 0, disconnects: 0, status: "absent" },
  { id: "13", person: "tamer", colorClass: "bg-[#0e7490]", role: "student", team: "backend", start: "18:00", end: "22:00", firstJoin: "18:05", lateness: 0, connectedMin: 224, disconnects: 0, status: "onTime" },
  { id: "14", person: "dina", colorClass: "bg-[#7c6cf0]", role: "student", team: "uiux", start: "18:00", end: "22:00", firstJoin: "19:10", lateness: 68, connectedMin: 95, disconnects: 2, status: "partial" },
];
