type FormatDateOptions = Intl.DateTimeFormatOptions;

export const formatDate = (
  date: string | Date,
  locale: string = "en-US",
  options?: FormatDateOptions,
) => {
  return new Date(date).toLocaleDateString(locale, {
    month: "short",
    day: "2-digit",
    year: "numeric",
    ...options,
  });
};
