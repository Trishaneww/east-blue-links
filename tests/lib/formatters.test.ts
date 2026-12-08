import { describe, expect, it } from 'vitest';

import {
  formatCompactWeekRange,
  formatDaysLeft,
  formatNarrowWeekday,
  formatWeekdaySpans,
} from '@/lib/formatters';

describe('formatWeekdaySpans', () => {
  it('joins back-to-back days into spans', () => {
    expect(
      formatWeekdaySpans(['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-25']),
    ).toBe('Mon – Wed, Fri');
  });

  it('lists single days on their own', () => {
    expect(formatWeekdaySpans(['2026-12-20', '2026-12-22', '2026-12-24'])).toBe(
      'Sun, Tue, Thu',
    );
  });

  it('is empty with no days', () => {
    expect(formatWeekdaySpans([])).toBe('');
  });
});

describe('formatCompactWeekRange', () => {
  it('shows the month once inside one month', () => {
    expect(formatCompactWeekRange('2026-12-13', '2026-12-19')).toBe('Dec 13–19');
  });

  it('shows both months across a month change', () => {
    expect(formatCompactWeekRange('2026-12-27', '2027-01-02')).toBe('Dec 27–Jan 2');
  });
});

describe('formatNarrowWeekday', () => {
  it('formats a single weekday letter', () => {
    expect(formatNarrowWeekday('2026-12-23')).toBe('W');
  });
});

describe('formatDaysLeft', () => {
  it('says today, one day or several', () => {
    expect(formatDaysLeft(0)).toBe('Today');
    expect(formatDaysLeft(1)).toBe('1 day');
    expect(formatDaysLeft(12)).toBe('12 days');
  });
});
