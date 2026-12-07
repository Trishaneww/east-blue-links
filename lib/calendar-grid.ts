import { eachDayOfInterval, endOfMonth, getDay, parseISO } from "date-fns";

import { formatIsoDate } from "@/lib/formatters";

export function buildMonthCells(monthStartDate: string): (string | null)[] {
  const monthStart = parseISO(monthStartDate);
  const leadingBlanks: null[] = Array.from({ length: getDay(monthStart) }, () => null);
  const monthDates = eachDayOfInterval({ start: monthStart, end: endOfMonth(monthStart) }).map(formatIsoDate);
  return [...leadingBlanks, ...monthDates];
}

export function listDatesBetween(startDate: string, endDate: string) {
  if (endDate < startDate) return [];
  return eachDayOfInterval({ start: parseISO(startDate), end: parseISO(endDate) }).map(formatIsoDate);
}

export function isDateWithin(isoDate: string, startDate: string, endDate: string) {
  return isoDate >= startDate && isoDate <= endDate;
}
