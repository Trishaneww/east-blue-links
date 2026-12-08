import { describe, expect, it } from 'vitest';

import { findNextUpEvent, formatEventWhen } from '@/lib/event-schedule';
import { buildCalendarEvent } from '../support/factories';

describe('formatEventWhen', () => {
  it('gives the day and time of a timed plan', () => {
    expect(formatEventWhen(buildCalendarEvent({ startTime: '20:00:00' }))).toBe(
      'on Wed, Dec 23 at 8 PM',
    );
  });

  it('gives only the day of an all-day plan', () => {
    expect(
      formatEventWhen(buildCalendarEvent({ isAllDay: true, startTime: null })),
    ).toBe('on Wed, Dec 23');
  });

  it('gives the dates of a trip', () => {
    expect(
      formatEventWhen(
        buildCalendarEvent({
          type: 'trip',
          startDate: '2027-01-03',
          endDate: '2027-01-06',
          isAllDay: true,
          startTime: null,
        }),
      ),
    ).toBe('from Sun, Jan 3 – Wed, Jan 6');
  });
});

describe('findNextUpEvent', () => {
  it('finds the soonest plan that hasn’t ended, including a trip underway', () => {
    const ended = buildCalendarEvent({ title: 'Ended', startDate: '2026-12-19', endDate: '2026-12-19' });
    const trip = buildCalendarEvent({ title: 'Trip', type: 'trip', startDate: '2026-12-18', endDate: '2026-12-22' });
    const later = buildCalendarEvent({ title: 'Later', startDate: '2026-12-23', endDate: '2026-12-23' });
    expect(findNextUpEvent([ended, trip, later], '2026-12-20')?.title).toBe('Trip');
  });

  it('is null when nothing is coming up', () => {
    expect(findNextUpEvent([], '2026-12-20')).toBeNull();
  });
});
