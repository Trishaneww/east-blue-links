import { differenceInCalendarDays, parseISO } from 'date-fns';

import { CALENDAR_END_DATE } from '@/constants/calendar';
import {
  CALENDAR_END_COUNTDOWN,
  UPCOMING_COUNTDOWNS,
  type Countdown,
} from '@/constants/countdowns';
import { formatDaysLeft, formatMonthDay } from '@/lib/formatters';

export interface CountdownProgress {
  countdown: Countdown;
  daysLeft: number;
}

export interface CountdownPill {
  countdown: Countdown;
  value: string;
}

/**
 * Lists the pills under a headline. The laptop adds a calendar-end pill, which shows "Jan 31" while
 * other countdowns run and the days left once they've passed.
 */
export function listCountdownPills(
  todayIsoDate: string,
  { includesCalendarEnd }: { includesCalendarEnd: boolean },
): CountdownPill[] {
  const upcomingCountdowns = listUpcomingCountdowns(todayIsoDate);
  const countdownPills = upcomingCountdowns.map((progress) => ({
    countdown: progress.countdown,
    value: formatDaysLeft(progress.daysLeft),
  }));
  const calendarEndProgress = buildCountdownProgress(CALENDAR_END_COUNTDOWN, todayIsoDate);
  if (!includesCalendarEnd || calendarEndProgress.daysLeft < 0) return countdownPills;
  return [
    ...countdownPills,
    {
      countdown: CALENDAR_END_COUNTDOWN,
      value:
        upcomingCountdowns.length > 0
          ? formatMonthDay(CALENDAR_END_DATE)
          : formatDaysLeft(calendarEndProgress.daysLeft),
    },
  ];
}

/** Lists the dashboard's countdowns: the ones still ahead, or once they've all passed, the days left in the calendar. */
export function listDashboardCountdowns(todayIsoDate: string) {
  const upcomingCountdowns = listUpcomingCountdowns(todayIsoDate);
  if (upcomingCountdowns.length > 0) return upcomingCountdowns;
  const calendarEndProgress = buildCountdownProgress(CALENDAR_END_COUNTDOWN, todayIsoDate);
  return calendarEndProgress.daysLeft < 0 ? [] : [calendarEndProgress];
}

/** Lists the countdowns still ahead; each drops off on its own day, since the moment has arrived. */
export function listUpcomingCountdowns(todayIsoDate: string) {
  return UPCOMING_COUNTDOWNS.map((countdown) =>
    buildCountdownProgress(countdown, todayIsoDate),
  ).filter((progress) => progress.daysLeft > 0);
}

function buildCountdownProgress(
  countdown: Countdown,
  todayIsoDate: string,
): CountdownProgress {
  return {
    countdown,
    daysLeft: differenceInCalendarDays(
      parseISO(countdown.startDate),
      parseISO(todayIsoDate),
    ),
  };
}
