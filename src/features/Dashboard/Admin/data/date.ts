// "ar-EG-u-nu-latn" = Arabic text but with 1 2 3 digits (like the rest of the app)
const localeTag = (locale: string) => (locale === "ar" ? "ar-EG-u-nu-latn" : "en-US");

export const formatDate = (date: Date, locale: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(localeTag(locale), options).format(date);
