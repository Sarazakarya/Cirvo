
const localeTag = (locale: string) => (locale === "ar" ? "ar-EG-u-nu-latn" : "en-US");

export const formatDate = (date: Date, locale: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(localeTag(locale), options).format(date);

export const addDays = (date: Date, days: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

export const formatClock = (time: string, locale: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return new Intl.DateTimeFormat(localeTag(locale), { hour: "numeric", minute: "2-digit" }).format(
    new Date(1970, 0, 1, hours, minutes),
  );
};
