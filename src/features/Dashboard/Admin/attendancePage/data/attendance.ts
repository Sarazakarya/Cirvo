import {
  AttendanceRow,
  AttendanceStatus,
  MemberRole,
  StatusChipVariant,
  TeamKey,
} from "../types/attendancetype";

export const STATUS_ORDER: AttendanceStatus[] = [
  "onTime",
  "late",
  "absent",
  "partial",
  "excused",
  "pending",
];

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
