import { AttendanceStatusKey } from "../types/StudentAttendanceReviewType";

export const badgeClasses: Record<AttendanceStatusKey, string> = {
  on_time: "bg-[#e6f6ec] text-[#15803d]",
  late: "bg-[#faebd7] text-[#b45309]",
  absent: "bg-[#fce7e9] text-[#dc2626]",
  excused: "bg-[#eceef3] text-[#475569]",
  partial: "bg-[#e5efff] text-[#2563eb]",
};

export const WEEK_DAYS = [
  "sat",
  "sun",
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
] as const;

export const cellBgMap: Record<AttendanceStatusKey | "empty", string> = {
  on_time: "bg-[#dff2e8] text-[#0f172a]",
  late: "bg-[#f8e9d5] text-[#0f172a]",
  absent: "bg-[#f9e1e3] text-[#0f172a]",
  excused: "bg-[#eceef3] text-[#334155]",
  partial: "bg-[#e3ecff] text-[#0f172a]",
  empty: "bg-[#f3f4f6] text-[#94a3b8]",
};

export const dotColorMap: Record<AttendanceStatusKey, string> = {
  excused: "bg-[#64748b]",
  partial: "bg-[#2563eb]",
  absent: "bg-[#dc2626]",
  late: "bg-[#b45309]",
  on_time: "bg-[#15803d]",
};

export const LEGEND_ORDER: AttendanceStatusKey[] = [
  "excused",
  "partial",
  "absent",
  "late",
  "on_time",
];
