import { EVENT_TYPE_LABELS } from '@/constants/events';
import { DAY_THEMES } from '@/constants/themes';
import {
  countDaysBetween,
  isCalendarDate,
  isDateWithin,
} from '@/lib/calendar-grid';
import type { CalendarEvent } from '@/lib/events';
import {
  formatQuantity,
  formatShortTimeOfDay,
  formatTimeRange,
  formatWeekdayDateRange,
  formatWeekdayMonthDay,
} from '@/lib/formatters';
import { findDayTheme } from '@/lib/themes';

export function isEventOnDate(event: CalendarEvent, isoDate: string) {
  return isDateWithin(isoDate, event.startDate, event.endDate);
}

export function listEventsOnDate(events: CalendarEvent[], isoDate: string) {
  return events.filter((event) => isEventOnDate(event, isoDate));
}

export function listEventsInRange(
  events: CalendarEvent[],
  startDate: string,
  endDate: string,
) {
  return events.filter(
    (event) => event.startDate <= endDate && event.endDate >= startDate,
  );
}

export function listAgendaDays(weekDates: string[], events: CalendarEvent[]) {
  return weekDates
    .filter(isCalendarDate)
    .map((isoDate) => ({
      isoDate,
      events: listEventsOnDate(events, isoDate),
      theme: findDayTheme(isoDate),
    }))
    .filter(
      (agendaDay) => agendaDay.events.length > 0 || agendaDay.theme?.agendaNote,
    );
}

export function findNextUpEvent(events: CalendarEvent[], todayIsoDate: string) {
  return events.find((event) => event.endDate >= todayIsoDate) ?? null;
}

export function formatEventTime(event: CalendarEvent) {
  if (event.isAllDay || !event.startTime) return 'All day';
  return formatTimeRange(event.startTime, event.endTime);
}

export function formatEventShortTime(event: CalendarEvent) {
  if (event.isAllDay || !event.startTime) return 'All day';
  return formatShortTimeOfDay(event.startTime);
}

export function formatEventWhen(event: CalendarEvent) {
  if (event.type === 'trip') return `from ${formatEventDates(event)}`;
  const day = `on ${formatWeekdayMonthDay(event.startDate)}`;
  if (event.isAllDay || !event.startTime) return day;
  return `${day} at ${formatShortTimeOfDay(event.startTime)}`;
}

export function formatEventDates(event: CalendarEvent) {
  return formatWeekdayDateRange(event.startDate, event.endDate);
}

export function formatEventTypeLabel(event: CalendarEvent) {
  if (event.type === 'link') return EVENT_TYPE_LABELS.link;
  return `${EVENT_TYPE_LABELS.trip} · ${formatEventDayCount(event)}`;
}

export function formatEventDayCount(event: CalendarEvent) {
  return formatQuantity(countEventDays(event), 'day');
}

export function countEventDays(event: CalendarEvent) {
  return countDaysBetween(event.startDate, event.endDate);
}

/** Finds the theme a trip takes on: only a trip that sits wholly inside a themed range, like Vegas on Jan 5–10. */
export function findTripTheme(
  event: Pick<CalendarEvent, 'type' | 'startDate' | 'endDate'>,
) {
  if (event.type !== 'trip') return undefined;
  return DAY_THEMES.find(
    (theme) =>
      isDateWithin(event.startDate, theme.startDate, theme.endDate) &&
      isDateWithin(event.endDate, theme.startDate, theme.endDate),
  );
}
