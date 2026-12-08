import { describe, expect, it } from 'vitest';

import { formatEventWhen } from '@/lib/event-schedule';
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
