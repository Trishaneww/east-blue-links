export const CALENDAR_START_DATE = '2026-12-01';
export const CALENDAR_END_DATE = '2027-01-31';

export interface CalendarMonth {
  startDate: string;
  endDate: string;
  label: string;
}

export const CALENDAR_MONTHS: CalendarMonth[] = [
  { startDate: CALENDAR_START_DATE, endDate: '2026-12-31', label: 'December' },
  { startDate: '2027-01-01', endDate: CALENDAR_END_DATE, label: 'January' },
];

export const WEEKDAY_INITIALS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export const CALENDAR_TIME_ZONE = 'America/Toronto';

export const WEEKDAY_SHORT_NAMES = [
  'Sun',
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
];

export const MONTH_PLANNER_PLAN_LIMIT = 3;
