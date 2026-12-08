import {
  addDays,
  addMonths,
  addWeeks,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  getDay,
  parseISO,
  startOfMonth,
  startOfWeek,
} from 'date-fns';

import {
  CALENDAR_END_DATE,
  CALENDAR_MONTHS,
  CALENDAR_START_DATE,
} from '@/constants/calendar';
import { formatIsoDate } from '@/lib/formatters';

export function buildMonthCells(monthStartDate: string): (string | null)[] {
  const monthStart = parseISO(monthStartDate);
  const leadingBlanks: null[] = Array.from(
    { length: getDay(monthStart) },
    () => null,
  );
  const monthDates = eachDayOfInterval({
    start: monthStart,
    end: endOfMonth(monthStart),
  }).map(formatIsoDate);
  return [...leadingBlanks, ...monthDates];
}

export function buildMonthGridDates(monthStartDate: string) {
  const monthStart = parseISO(monthStartDate);
  return eachDayOfInterval({
    start: startOfWeek(monthStart),
    end: endOfWeek(endOfMonth(monthStart)),
  }).map(formatIsoDate);
}

export function listDatesBetween(startDate: string, endDate: string) {
  if (endDate < startDate) return [];
  return eachDayOfInterval({
    start: parseISO(startDate),
    end: parseISO(endDate),
  }).map(formatIsoDate);
}

export function isDateWithin(
  isoDate: string,
  startDate: string,
  endDate: string,
) {
  return isoDate >= startDate && isoDate <= endDate;
}

export function isCalendarDate(isoDate: string) {
  return isDateWithin(isoDate, CALENDAR_START_DATE, CALENDAR_END_DATE);
}

export function clampToCalendar(isoDate: string) {
  if (isoDate < CALENDAR_START_DATE) return CALENDAR_START_DATE;
  if (isoDate > CALENDAR_END_DATE) return CALENDAR_END_DATE;
  return isoDate;
}

export function findWeekStartDate(isoDate: string) {
  return formatIsoDate(startOfWeek(parseISO(isoDate)));
}

export function listWeekDates(weekStartDate: string) {
  return listDatesBetween(
    weekStartDate,
    formatIsoDate(addDays(parseISO(weekStartDate), 6)),
  );
}

export function shiftWeekStartDate(weekStartDate: string, weekCount: number) {
  return formatIsoDate(addWeeks(parseISO(weekStartDate), weekCount));
}

export function findMonthStartDate(isoDate: string) {
  return formatIsoDate(startOfMonth(parseISO(isoDate)));
}

export function shiftMonthStartDate(
  monthStartDate: string,
  monthCount: number,
) {
  return formatIsoDate(addMonths(parseISO(monthStartDate), monthCount));
}

export function findCalendarMonth(monthStartDate: string) {
  return CALENDAR_MONTHS.find((month) => month.startDate === monthStartDate);
}

export function formatMonthSlug(monthStartDate: string) {
  return monthStartDate.slice(0, 7);
}

export function parseMonthSlug(monthSlug: string) {
  return findCalendarMonth(`${monthSlug}-01`);
}

export function countDaysBetween(startDate: string, endDate: string) {
  return listDatesBetween(startDate, endDate).length;
}

/** Finds the weeks either side of a week, leaving out any that fall wholly outside Dec 1 – Jan 31. */
export function findAdjacentWeekStartDates(weekStartDate: string) {
  const nextWeekStartDate = shiftWeekStartDate(weekStartDate, 1);
  return {
    previousWeekStartDate:
      weekStartDate > CALENDAR_START_DATE
        ? shiftWeekStartDate(weekStartDate, -1)
        : null,
    nextWeekStartDate:
      nextWeekStartDate <= CALENDAR_END_DATE ? nextWeekStartDate : null,
  };
}

/** Parses a `?week=` value: only a Sunday whose week overlaps the Dec 1 – Jan 31 calendar counts, anything else is null. */
export function parseWeekSlug(weekSlug: string | string[] | undefined) {
  if (typeof weekSlug !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(weekSlug))
    return null;
  if (findWeekStartDate(weekSlug) !== weekSlug) return null;
  const weekDates = listWeekDates(weekSlug);
  return weekDates.some(isCalendarDate) ? weekSlug : null;
}

export function pickDefaultPlanDate(dates: string[], todayIsoDate: string) {
  const calendarDates = dates.filter(isCalendarDate);
  if (calendarDates.includes(todayIsoDate)) return todayIsoDate;
  return (
    calendarDates.find((isoDate) => isoDate > todayIsoDate) ??
    calendarDates[0] ??
    clampToCalendar(todayIsoDate)
  );
}
