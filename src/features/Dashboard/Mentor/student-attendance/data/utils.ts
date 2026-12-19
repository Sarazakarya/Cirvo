import type { AttendanceRowStatus } from "../types/StudentAttendanceType";

export const statusBadgeMap: Record<AttendanceRowStatus, string> = {
  on_time: "bg-[#e8f8f0] text-[#16a36a]",
  excused: "bg-[#edf5ff] text-[#3b82f6]",
  late: "bg-[#fff4e5] text-[#b45309]",
  absent: "bg-[#fff0f0] text-[#e5484d]",
  partial: "bg-[#e3ecff] text-[#1d4ed8]",
};
