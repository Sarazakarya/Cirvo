import { ScheduleEventTone } from "../types/StudentScheduleType";

export const ROW_HEIGHT = 44;

export const toneClasses: Record<ScheduleEventTone, string> = {
  cohort: "bg-[#6d5dfc] text-white hover:bg-[#5c4be9] border-[#5c4be9]/30",
  office: "bg-[#ea53b5] text-white hover:bg-[#d943a4] border-[#d943a4]/30",
  review: "bg-[#f59e0b] text-white hover:bg-[#e08e06] border-[#e08e06]/30",
};

export const formatHourLabel = (hour: number) => {
  if (hour === 12) return "12 PM";
  if (hour > 12) return `${hour - 12} PM`;
  return `${hour} AM`;
};
