import type {
  HoursData,
  PunctualityData,
  ReportMember,
  ReportPeriod,
} from "../types/report";

export const HOURS_DATA: Record<ReportPeriod, HoursData[]> = {
  daily: [
    { label: "sat", scheduled: 8, connected: 7 },
    { label: "sun", scheduled: 7, connected: 6 },
    { label: "mon", scheduled: 9, connected: 8 },
    { label: "tue", scheduled: 8, connected: 7 },
    { label: "wed", scheduled: 9, connected: 8 },
    { label: "thu", scheduled: 6, connected: 5 },
    { label: "fri", scheduled: 7, connected: 6 },
  ],
  weekly: [
    { label: "week1", scheduled: 40, connected: 35 },
    { label: "week2", scheduled: 45, connected: 39 },
    { label: "week3", scheduled: 38, connected: 34 },
    { label: "week4", scheduled: 48, connected: 43 },
  ],
  monthly: [
    { label: "jan", scheduled: 80, connected: 65 },
    { label: "feb", scheduled: 65, connected: 55 },
    { label: "mar", scheduled: 90, connected: 75 },
    { label: "apr", scheduled: 70, connected: 60 },
    { label: "may", scheduled: 85, connected: 70 },
    { label: "jun", scheduled: 60, connected: 50 },
    { label: "jul", scheduled: 75, connected: 65 },
  ],
};

export const PUNCTUALITY_DATA: Record<ReportPeriod, PunctualityData[]> = {
  daily: [
    { label: "sat", value: 85 },
    { label: "sun", value: 90 },
    { label: "mon", value: 75 },
    { label: "tue", value: 95 },
    { label: "wed", value: 88 },
    { label: "thu", value: 92 },
    { label: "fri", value: 90 },
  ],
  weekly: [
    { label: "week1", value: 75 },
    { label: "week2", value: 82 },
    { label: "week3", value: 88 },
    { label: "week4", value: 95 },
  ],
  monthly: [
    { label: "jan", value: 65 },
    { label: "feb", value: 75 },
    { label: "mar", value: 70 },
    { label: "apr", value: 85 },
    { label: "may", value: 80 },
    { label: "jun", value: 90 },
    { label: "jul", value: 88 },
  ],
};
