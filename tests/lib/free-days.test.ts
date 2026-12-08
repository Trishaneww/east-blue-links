import { describe, expect, it } from 'vitest';

import { listWeekDates } from '@/lib/calendar-grid';
import {
  buildAvailabilityRows,
  cycleAvailabilityStatus,
  listAllFreeDates,
  listFreeDaysWeeks,
} from '@/lib/free-days';
import { buildCrewMember } from '../support/factories';

const christmasWeek = listWeekDates('2026-12-20');

describe('buildAvailabilityRows', () => {
  const crewMembers = [
    buildCrewMember({ id: 'trishane' }),
    buildCrewMember({ id: 'justin', homeFrom: '2026-12-22', homeTo: '2027-01-20' }),
    buildCrewMember({ id: 'archer', homeFrom: null, homeTo: null }),
  ];

  it('puts the signed-in friend first and keeps the rest in crew order', () => {
    const rows = buildAvailabilityRows(crewMembers, 'archer', christmasWeek, []);
    expect(rows.map((row) => row.crewMember.id)).toEqual([
      'archer',
      'trishane',
      'justin',
    ]);
    expect(rows.map((row) => row.isCurrentFriend)).toEqual([true, false, false]);
  });

  it('marks days free by default, uses saved days, and away outside home dates', () => {
    const rows = buildAvailabilityRows(crewMembers, 'trishane', christmasWeek, [
      { friendId: 'trishane', date: '2026-12-24', status: 'busy' },
      { friendId: 'justin', date: '2026-12-23', status: 'busy' },
    ]);
    const [trishaneRow, justinRow, archerRow] = rows;

    expect(trishaneRow.cells.map((cell) => cell.status)).toEqual([
      'free', 'free', 'free', 'free', 'busy', 'free', 'free',
    ]);
    expect(justinRow.cells.map((cell) => cell.status)).toEqual([
      'away', 'away', 'free', 'busy', 'free', 'free', 'free',
    ]);
    // A friend who hasn't set home dates yet counts as home.
    expect(archerRow.cells.every((cell) => cell.status === 'free')).toBe(true);
  });

  it('only lets the signed-in friend edit their own home days', () => {
    const signedInAsJustin = buildAvailabilityRows(
      crewMembers,
      'justin',
      christmasWeek,
      [],
    );
    const [justinRow, trishaneRow] = signedInAsJustin;

    expect(justinRow.cells.map((cell) => cell.isEditable)).toEqual([
      false, false, true, true, true, true, true,
    ]);
    expect(trishaneRow.cells.some((cell) => cell.isEditable)).toBe(false);
  });

  it('leaves days outside Dec 1 – Jan 31 blank and locked', () => {
    const firstWeek = listWeekDates('2026-11-29');
    const [row] = buildAvailabilityRows(
      [buildCrewMember({ id: 'trishane' })],
      'trishane',
      firstWeek,
      [],
    );
    expect(row.cells.slice(0, 2)).toEqual([
      { date: '2026-11-29', status: null, isEditable: false },
      { date: '2026-11-30', status: null, isEditable: false },
    ]);
    expect(row.cells[2]).toEqual({
      date: '2026-12-01',
      status: 'free',
      isEditable: true,
    });
  });
});

describe('listAllFreeDates', () => {
  it('lists the days every row is free', () => {
    const rows = buildAvailabilityRows(
      [
        buildCrewMember({ id: 'trishane' }),
        buildCrewMember({ id: 'justin', homeFrom: '2026-12-21', homeTo: '2027-01-20' }),
      ],
      'trishane',
      christmasWeek,
      [{ friendId: 'trishane', date: '2026-12-24', status: 'busy' }],
    );
    expect(listAllFreeDates(rows)).toEqual([
      '2026-12-21',
      '2026-12-22',
      '2026-12-23',
      '2026-12-25',
      '2026-12-26',
    ]);
  });

  it('is empty with no rows', () => {
    expect(listAllFreeDates([])).toEqual([]);
  });
});

describe('cycleAvailabilityStatus', () => {
  it('goes free → busy → away → free', () => {
    expect(cycleAvailabilityStatus('free')).toBe('busy');
    expect(cycleAvailabilityStatus('busy')).toBe('away');
    expect(cycleAvailabilityStatus('away')).toBe('free');
  });
});

describe('listFreeDaysWeeks', () => {
  it('covers Nov 29 – Feb 6 in whole Sunday weeks', () => {
    const weeks = listFreeDaysWeeks();
    expect(weeks).toHaveLength(10);
    expect(weeks[0]).toMatchObject({ startDate: '2026-11-29', endDate: '2026-12-05' });
    expect(weeks.at(-1)).toMatchObject({ startDate: '2027-01-31', endDate: '2027-02-06' });
  });

  it('tags only the Vegas week with its theme', () => {
    const themedWeeks = listFreeDaysWeeks().filter((week) => week.themeType);
    expect(themedWeeks).toEqual([
      { startDate: '2027-01-03', endDate: '2027-01-09', themeType: 'vegas' },
    ]);
  });
});
