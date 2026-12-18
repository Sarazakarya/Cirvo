type Translate = (key: string, values?: Record<string, string | number>) => string;

// 48 -> "48 min", 72 -> "1h 12m", 120 -> "2h"
export const formatDuration = (minutes: number, t: Translate) => {
  if (minutes < 60) return t("units.min", { value: minutes });

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  return rest === 0 ? t("units.hours", { hours }) : t("units.hoursMinutes", { hours, minutes: rest });
};

// 612 -> "612 MB", 1100 -> "1.1 GB"
export const formatSize = (mb: number, t: Translate) => {
  if (mb < 1000) return t("units.mb", { value: mb });

  return t("units.gb", { value: (mb / 1000).toFixed(1) });
};

// "2026-12-01" -> "Dec 1"
export const formatDate = (iso: string, locale: string) =>
  new Date(iso).toLocaleDateString(locale, { month: "short", day: "numeric" });
