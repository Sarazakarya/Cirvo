export type ScheduleWeekKey = "thisWeek" | "nextWeek";

export type ScheduleEventTone = "cohort" | "office" | "review";

export interface StudentScheduleEvent {
  id: string;
  week: ScheduleWeekKey;
  dayIndex: number; // 0 = Sat, 1 = Sun, 2 = Mon, 3 = Tue, 4 = Wed, 5 = Thu, 6 = Fri
  startHour: number; // 9 = 9 AM, 14 = 2 PM, 18 = 6 PM
  durationHours: number;
  titleKey: string;
  timeRange: string;
  locationKey: string;
  tone: ScheduleEventTone;
}
