import { describe, expect, it } from 'vitest';

import { hasScheduleChange } from '@/lib/plan-changes';

describe('hasScheduleChange', () => {
  it('is true when the date or time moved', () => {
    expect(hasScheduleChange({ startDate: ['2026-12-22', '2026-12-23'] })).toBe(true);
    expect(hasScheduleChange({ startTime: ['19:00', '20:00'] })).toBe(true);
    expect(hasScheduleChange({ isAllDay: [false, true] })).toBe(true);
  });

  it('is false for other edits', () => {
    expect(hasScheduleChange({ title: ['Wings', 'Wings at BP'], location: [null, 'BP'] })).toBe(false);
  });
});
