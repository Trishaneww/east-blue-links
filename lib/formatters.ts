import {
  differenceInCalendarDays,
  differenceInMinutes,
  format,
  isSameMonth,
  parseISO,
} from "date-fns";

import { convertToCalendarTimeZone } from "@/lib/time-zone";

const MONTH_DAY_FORMAT = "MMM d";
const TIME_OF_DAY_FORMAT = "h:mm a";

export function formatIsoDate(date: Date) {
  return format(date, "yyyy-MM-dd");
}

export function formatMonthDay(isoDate: string) {
  return format(parseISO(isoDate), MONTH_DAY_FORMAT);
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

export function formatLongWeekday(isoDate: string) {
  return format(parseISO(isoDate), "EEEE");
}

export function formatLongMonthDay(isoDate: string) {
  return format(parseISO(isoDate), "MMMM d");
}

export function formatShortWeekday(isoDate: string) {
  return format(parseISO(isoDate), "EEE");
}

export function formatNarrowWeekday(isoDate: string) {
  return format(parseISO(isoDate), "EEEEE");
}

/** Formats dates as weekday spans, joining back-to-back days: "Sun – Wed, Fri". */
export function formatWeekdaySpans(isoDates: string[]) {
  const spans: string[][] = [];
  for (const isoDate of isoDates) {
    const lastSpan = spans.at(-1);
    const isNextDay =
      lastSpan &&
      differenceInCalendarDays(parseISO(isoDate), parseISO(lastSpan.at(-1)!)) === 1;
    if (isNextDay) lastSpan.push(isoDate);
    else spans.push([isoDate]);
  }
  return spans
    .map((span) =>
      span.length === 1
        ? formatShortWeekday(span[0])
        : `${formatShortWeekday(span[0])} – ${formatShortWeekday(span.at(-1)!)}`,
    )
    .join(", ");
}

export function formatMonthYear(isoDate: string) {
  return format(parseISO(isoDate), "MMMM yyyy");
}

export function formatWeekRange(startDate: string, endDate: string) {
  const isWithinOneMonth = isSameMonth(parseISO(startDate), parseISO(endDate));
  return `${formatLongMonthDay(startDate)} – ${isWithinOneMonth ? formatDayOfMonth(endDate) : formatLongMonthDay(endDate)}`;
}

export function formatCompactWeekRange(startDate: string, endDate: string) {
  const isWithinOneMonth = isSameMonth(parseISO(startDate), parseISO(endDate));
  return `${formatMonthDay(startDate)}–${isWithinOneMonth ? formatDayOfMonth(endDate) : formatMonthDay(endDate)}`;
}

export function formatWeekdayDateRange(startDate: string, endDate: string) {
  if (startDate === endDate) return formatWeekdayMonthDay(startDate);
  return `${formatWeekdayMonthDay(startDate)} – ${formatWeekdayMonthDay(endDate)}`;
}

export function formatTimeOfDay(time: string) {
  return format(parseTimeOfDay(time), TIME_OF_DAY_FORMAT);
}

export function formatShortTimeOfDay(time: string) {
  const timeOfDay = parseTimeOfDay(time);
  return format(timeOfDay, timeOfDay.getMinutes() === 0 ? "h a" : TIME_OF_DAY_FORMAT);
}

function parseTimeOfDay(time: string) {
  return parseISO(`2000-01-01T${time}`);
}

export function formatTimeRange(startTime: string, endTime: string | null) {
  if (!endTime) return formatTimeOfDay(startTime);
  const startLabel = formatTimeOfDay(startTime);
  const endLabel = formatTimeOfDay(endTime);
  const isSameHalfOfDay = startLabel.slice(-2) === endLabel.slice(-2);
  return `${isSameHalfOfDay ? startLabel.slice(0, -3) : startLabel} – ${endLabel}`;
}

export function formatQuantity(count: number, noun: string) {
  return count === 1 ? `1 ${noun}` : `${count} ${noun}s`;
}

export function formatDaysLeft(daysLeft: number) {
  return daysLeft === 0 ? "Today" : formatQuantity(daysLeft, "day");
}

export function formatNameList(names: string[]) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

export function formatTimestampDate(timestamp: Date) {
  return formatIsoDate(convertToCalendarTimeZone(timestamp));
}

export function formatTimestampMonthDay(timestamp: Date) {
  return format(convertToCalendarTimeZone(timestamp), MONTH_DAY_FORMAT);
}

export function formatTimestampTime(timestamp: Date) {
  return format(convertToCalendarTimeZone(timestamp), TIME_OF_DAY_FORMAT);
}

export function formatTimestampMonthDayTime(timestamp: Date) {
  return format(convertToCalendarTimeZone(timestamp), `${MONTH_DAY_FORMAT}, ${TIME_OF_DAY_FORMAT}`);
}

export function formatRelativeTime(timestamp: Date, now: Date) {
  const minutesAgo = differenceInMinutes(now, timestamp);
  if (minutesAgo < 1) return "Just now";
  if (minutesAgo < 60) return `${minutesAgo} min ago`;
  if (minutesAgo < 24 * 60) return `${Math.floor(minutesAgo / 60)} hr ago`;
  return formatTimestampMonthDay(timestamp);
}

export function formatDuration(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  const hourLabel = hours === 1 ? "1 hr" : `${hours} hrs`;
  return minutes === 0 ? hourLabel : `${hourLabel} ${minutes} min`;
}
