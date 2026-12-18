import {
  AttendanceDayStatus,
  CohortFilter,
  StudentStatus,
} from "../types/StudentType";

export const statusBadgeMap: Record<StudentStatus, string> = {
  on_track: "bg-[#e8f8f0] text-[#16a36a]",
  below_min: "bg-[#fff0f0] text-[#e5484d]",
  watching: "bg-[#fff5e5] text-[#e9a23b]",
  under_review: "bg-[#edf5ff] text-[#3988e8]",
};

export const dayColorMap: Record<AttendanceDayStatus, string> = {
  on_time: "bg-[#16a36a]",
  late: "bg-[#b45309]",
  absent: "bg-[#dc2626]",
  none: "bg-[#e2e8f0] dark:bg-[#334155]",
};

export const cohorts: CohortFilter[] = ["all", "Frontend", "Backend", "UI/UX"];

export const statusBadgeStyle: Record<StudentStatus, string> = {
  on_track: "bg-[#e8f8f0] text-[#16a36a]",
  below_min: "bg-[#fff0f0] text-[#e5484d]",
  watching: "bg-[#fff5e5] text-[#e9a23b]",
  under_review: "bg-[#edf5ff] text-[#3988e8]",
};

export const getBarColor = (rate: number) => {
  if (rate >= 85) return "bg-[#16a36a]";
  if (rate >= 80) return "bg-[#d97706]";
  return "bg-[#dc2626]";
};
