import type {
  AttendanceDayStatus,
  MentorSessionItem,
} from "../types/MentorAttendanceType";

export const badgeStyleMap: Record<MentorSessionItem["status"], string> = {
  on_time: "bg-[#e8f8f0] text-[#16a36a]",
  late: "bg-[#fff4e5] text-[#b45309]",
  absent: "bg-[#fff0f0] text-[#e5484d]",
  partial: "bg-[#e3ecff] text-[#1d4ed8]",
  excused: "bg-[#edf5ff] text-[#3b82f6]",
};
export const dayKeys = [
  "sat",
  "sun",
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
] as const;

export const cellStyleMap: Record<AttendanceDayStatus, string> = {
  on_time: "bg-[#dff5ea] text-[#0f172a]",
  late: "bg-[#faebd7] text-[#0f172a]",
  absent: "bg-[#fce7e9] text-[#0f172a]",
  partial: "bg-[#e3ecff] text-[#0f172a]",
  excused: "bg-[#eef2f6] text-[#0f172a]",
  off: "bg-[#f4f5f7] text-[#64748b]",
};

export const dotColorMap: Record<
  Exclude<AttendanceDayStatus, "off">,
  string
> = {
  on_time: "bg-[#16a36a]",
  late: "bg-[#9a5b13]",
  absent: "bg-[#e5484d]",
  partial: "bg-[#1d4ed8]",
  excused: "bg-[#3b82f6]",
};

export const legendKeys: Exclude<AttendanceDayStatus, "off">[] = [
  "excused",
  "partial",
  "absent",
  "late",
  "on_time",
];
