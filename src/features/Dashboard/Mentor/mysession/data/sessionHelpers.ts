export const formatTime = (hour: number, locale: string) => {
  const date = new Date(
    2000,
    0,
    1,
    Math.floor(hour),
    Math.round((hour % 1) * 60),
  );
  return date.toLocaleTimeString(locale, {
    hour: "numeric",
    minute: "2-digit",
  });
};

export const formatDayLabel = (iso: string, locale: string) => {
  const date = new Date(`${iso}T12:00:00`);
  const weekday = date.toLocaleDateString(locale, { weekday: "short" });
  const day = date.toLocaleDateString(locale, { day: "numeric" });

  return `${weekday} ${day}`;
};
