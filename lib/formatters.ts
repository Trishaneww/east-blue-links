import { format, parseISO } from "date-fns";

export function formatIsoDate(date: Date) {
  return format(date, "yyyy-MM-dd");
}

export function formatMonthDay(isoDate: string) {
  return format(parseISO(isoDate), "MMM d");
}

export function formatWeekdayMonthDay(isoDate: string) {
  return format(parseISO(isoDate), "EEE, MMM d");
}

export function formatDayOfMonth(isoDate: string) {
  return format(parseISO(isoDate), "d");
}

export function formatDateRange(startDate: string, endDate: string) {
  return `${formatMonthDay(startDate)} – ${formatMonthDay(endDate)}`;
}

export function formatDateList(isoDates: string[], maxShown = 3) {
  if (isoDates.length === 0) return "None";
  const shownDates = isoDates.slice(0, maxShown).map(formatMonthDay).join(", ");
  const hiddenCount = isoDates.length - maxShown;
  return hiddenCount > 0 ? `${shownDates} +${hiddenCount} more` : shownDates;
}

export function formatInitial(name: string) {
  return name.charAt(0).toUpperCase();
}

const COUNT_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

export function formatCount(count: number) {
  return COUNT_WORDS[count] ?? String(count);
}
