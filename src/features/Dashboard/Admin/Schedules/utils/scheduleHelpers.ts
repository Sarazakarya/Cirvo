import {
  COLOR_CLASSES,
  FIRST_HOUR,
  HOUR_HEIGHT,
  LAST_HOUR,
  TARGETS,
} from "../data/schedules";
import { DAY_KEYS, type TargetKey, type WeekDay } from "../types/ScheduleType";

export const getWeekDays = (today: Date): WeekDay[] => {
  const start = new Date(today);
  const dayIndex = (today.getDay() + 1) % 7;

  start.setDate(start.getDate() - dayIndex);

  return DAY_KEYS.map((key, index) => {
    const date = new Date(start);
    date.setDate(date.getDate() + index);

    return {
      key,
      date: date.getDate(),
    };
  });
};

export const toHours = (time?: string | number | null): number => {
  if (typeof time === "number") {
    return Number.isFinite(time) ? time : 0;
  }

  if (typeof time !== "string" || !time.trim()) {
    return 0;
  }

  const timePart = time.includes("T") ? time.split("T")[1] : time;
  const [hoursStr, minutesStr = "0"] = timePart.split(":");

  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);

  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    return 0;
  }

  return hours + minutes / 60;
};

export const formatTime = (hours: number, locale: string) => {
  const safeHours = Number.isFinite(hours) ? hours : 0;
  const date = new Date(2000, 0, 1);
  date.setHours(safeHours, (safeHours % 1) * 60);

  return date.toLocaleTimeString(locale, {
    hour: "numeric",
    minute: "2-digit",
  });
};

export const formatHourLabel = (hour: number, locale: string) => {
  const date = new Date(2000, 0, 1, hour);

  return date.toLocaleTimeString(locale, {
    hour: "numeric",
  });
};

export const getTarget = (key: TargetKey) => {
  return TARGETS.find((target) => target.key === key) || TARGETS[0];
};

export const getColorClass = (key: TargetKey) => {
  const target = getTarget(key);
  return COLOR_CLASSES[target.color];
};

export const getTop = (hour: number) => {
  return (Math.max(hour, FIRST_HOUR) - FIRST_HOUR) * HOUR_HEIGHT;
};

export const getHeight = (start: number, end: number) => {
  const sessionStart = Math.max(start, FIRST_HOUR);
  const sessionEnd = Math.min(end, LAST_HOUR);

  return Math.max(0, (sessionEnd - sessionStart) * HOUR_HEIGHT);
};
