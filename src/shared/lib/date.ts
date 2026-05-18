export type DateFormat = "short" | "medium" | "long" | "relative";

export interface FormatDateOptions {
  format?: DateFormat;
  locale?: string;
}

export function formatDate(
  input: Date | string | null | undefined,
  options: FormatDateOptions = {},
): string {
  const { format = "short", locale = "ru" } = options;

  if (!input) return "-";

  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return "-";
  if (format === "relative") {
    return formatRelative(date, locale);
  }
  return new Intl.DateTimeFormat(locale, getOptionsByFormat(format)).format(date);
}
function getOptionsByFormat(format: Exclude<DateFormat, "relative">): Intl.DateTimeFormatOptions {
  switch (format) {
    case "short":
      return { day: "numeric", month: "short" };
    case "medium":
      return { day: "numeric", month: "long", year: "numeric" };
    case "long":
      return { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" };
  }
}
function formatRelative(date: Date, locale: string): string {
  const now = new Date();
  const diffDays = Math.round(date.getTime() - now.getTime()) / (1000 / 60 / 60 / 24);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  return rtf.format(diffDays, "day");
}
