import type { CrewMember } from '@/lib/crew';
import type { CalendarEvent } from '@/lib/events';

export function buildCalendarEvent(
  overrides: Partial<CalendarEvent> = {},
): CalendarEvent {
  return {
    id: crypto.randomUUID(),
    title: 'Wings at Boston Pizza',
    type: 'link',
    visibility: 'everyone',
    startDate: '2026-12-23',
    endDate: '2026-12-23',
    startTime: '20:00:00',
    endTime: null,
    isAllDay: false,
    location: null,
    notes: null,
    createdBy: 'trishane',
    createdAt: new Date('2026-12-01T12:00:00Z'),
    updatedBy: null,
    updatedAt: null,
    deletedAt: null,
    deletedBy: null,
    invitedFriendIds: [],
    rsvps: [],
    ...overrides,
  };
}

export function buildCrewMember(
  overrides: Partial<CrewMember> & Pick<CrewMember, 'id'>,
): CrewMember {
  return {
    name: overrides.id,
    isOwner: false,
    avatarId: null,
    homeFrom: '2026-12-01',
    homeTo: '2027-01-31',
    hasOnboarded: true,
    hasEmailOptIn: true,
    ...overrides,
  };
}
