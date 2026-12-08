import { CALENDAR_END_DATE, CALENDAR_START_DATE } from '@/constants/calendar';
import {
  AVAILABILITY_STATUSES,
  type AvailabilityStatus,
} from '@/constants/availability';
import { DAY_THEMES, type DayThemeType } from '@/constants/themes';
import type { availability } from '@/db/schema';
import {
  findWeekStartDate,
  isCalendarDate,
  isDateWithin,
  listWeekDates,
  shiftWeekStartDate,
} from '@/lib/calendar-grid';
import type { CrewMember } from '@/lib/crew';

export type StoredAvailability = Pick<
  typeof availability.$inferSelect,
  'friendId' | 'date' | 'status'
>;

export interface AvailabilityCell {
  date: string;
  status: AvailabilityStatus | null;
  isEditable: boolean;
}

export interface AvailabilityRow {
  crewMember: CrewMember;
  isCurrentFriend: boolean;
  cells: AvailabilityCell[];
}

export interface FreeDaysWeek {
  startDate: string;
  endDate: string;
  themeType: DayThemeType | null;
}

export function listFreeDaysWeeks(): FreeDaysWeek[] {
  const weekStartDates: string[] = [];
  for (
    let weekStartDate = findWeekStartDate(CALENDAR_START_DATE);
    weekStartDate <= CALENDAR_END_DATE;
    weekStartDate = shiftWeekStartDate(weekStartDate, 1)
  )
    weekStartDates.push(weekStartDate);
  return weekStartDates.map((weekStartDate) => {
    const weekDates = listWeekDates(weekStartDate);
    return {
      startDate: weekStartDate,
      endDate: weekDates[6],
      themeType:
        DAY_THEMES.find(
          (theme) =>
            theme.showsOnWeekTab && weekDates.includes(theme.startDate),
        )?.type ?? null,
    };
  });
}

/** Builds the grid rows, the signed-in friend first; only that friend's own days inside their home dates can be changed. */
export function buildAvailabilityRows(
  crewMembers: CrewMember[],
  currentFriendId: string,
  weekDates: string[],
  storedAvailability: StoredAvailability[],
): AvailabilityRow[] {
  const storedStatusByKey = new Map(
    storedAvailability.map((stored) => [
      buildAvailabilityKey(stored.friendId, stored.date),
      stored.status,
    ]),
  );
  const orderedCrewMembers = [
    ...crewMembers.filter((crewMember) => crewMember.id === currentFriendId),
    ...crewMembers.filter((crewMember) => crewMember.id !== currentFriendId),
  ];

  return orderedCrewMembers.map((crewMember) => {
    const isCurrentFriend = crewMember.id === currentFriendId;
    return {
      crewMember,
      isCurrentFriend,
      cells: weekDates.map((date) => {
        const isHomeDay = isWithinHomeDates(crewMember, date);
        return {
          date,
          status: resolveAvailabilityStatus(
            date,
            isHomeDay,
            storedStatusByKey.get(buildAvailabilityKey(crewMember.id, date)),
          ),
          isEditable: isCurrentFriend && isCalendarDate(date) && isHomeDay,
        };
      }),
    };
  });
}

export function listAllFreeDates(availabilityRows: AvailabilityRow[]) {
  const [firstRow] = availabilityRows;
  if (!firstRow) return [];
  return firstRow.cells
    .map((cell) => cell.date)
    .filter((_date, dayIndex) =>
      availabilityRows.every((row) => row.cells[dayIndex].status === 'free'),
    );
}

export function cycleAvailabilityStatus(status: AvailabilityStatus) {
  const nextIndex =
    (AVAILABILITY_STATUSES.indexOf(status) + 1) % AVAILABILITY_STATUSES.length;
  return AVAILABILITY_STATUSES[nextIndex];
}

function buildAvailabilityKey(friendId: string, date: string) {
  return `${friendId}:${date}`;
}

/** Checks whether a day falls within a friend's home dates; a friend with no home dates yet counts as home. */
function isWithinHomeDates(crewMember: CrewMember, date: string) {
  if (!crewMember.homeFrom || !crewMember.homeTo) return true;
  return isDateWithin(date, crewMember.homeFrom, crewMember.homeTo);
}

/** Resolves a day's status: null outside Dec 1 – Jan 31, Away outside home dates, and Free when nothing is saved. */
function resolveAvailabilityStatus(
  date: string,
  isHomeDay: boolean,
  storedStatus: AvailabilityStatus | undefined,
): AvailabilityStatus | null {
  if (!isCalendarDate(date)) return null;
  if (!isHomeDay) return 'away';
  return storedStatus ?? 'free';
}
