import { describe, expect, it } from 'vitest';

import {
  listCountdownPills,
  listDashboardCountdowns,
  listUpcomingCountdowns,
} from '@/lib/countdowns';

function summarizePills(todayIsoDate: string, includesCalendarEnd: boolean) {
  return listCountdownPills(todayIsoDate, { includesCalendarEnd }).map(
    ({ countdown, value }) => `${countdown.label} ${value}`,
  );
}

describe('listUpcomingCountdowns', () => {
  it('counts the days to New Year’s and Vegas', () => {
    expect(
      listUpcomingCountdowns('2026-12-07').map(({ countdown, daysLeft }) => [countdown.type, daysLeft]),
    ).toEqual([
      ['new-year', 25],
      ['vegas', 29],
    ]);
  });

  it('drops a countdown on its own day', () => {
    expect(listUpcomingCountdowns('2026-12-31').map(({ daysLeft }) => daysLeft)).toEqual([1, 5]);
    expect(listUpcomingCountdowns('2027-01-01').map(({ countdown }) => countdown.type)).toEqual(['vegas']);
    expect(listUpcomingCountdowns('2027-01-05')).toEqual([]);
  });
});

describe('listCountdownPills', () => {
  it('shows only the running countdowns on phones', () => {
    expect(summarizePills('2026-12-07', false)).toEqual(['New Year’s 25 days', 'Vegas 29 days']);
    expect(summarizePills('2027-01-12', false)).toEqual([]);
  });

  it('adds the calendar end on laptops, as a date until the other countdowns pass', () => {
    expect(summarizePills('2026-12-07', true)).toEqual([
      'New Year’s 25 days',
      'Vegas 29 days',
      'Calendar ends Jan 31',
    ]);
    expect(summarizePills('2027-01-12', true)).toEqual(['Calendar ends 19 days']);
    expect(summarizePills('2027-01-31', true)).toEqual(['Calendar ends Today']);
  });
});

describe('listDashboardCountdowns', () => {
  it('falls back to the days left in the calendar once the others pass', () => {
    expect(
      listDashboardCountdowns('2027-01-20').map(({ countdown, daysLeft }) => [countdown.type, daysLeft]),
    ).toEqual([['calendar-end', 11]]);
  });

  it('is empty after the calendar ends', () => {
    expect(listDashboardCountdowns('2027-02-01')).toEqual([]);
  });
});
