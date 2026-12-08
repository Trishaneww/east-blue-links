import type { RsvpGroup, RsvpStatus } from '@/constants/rsvps';
import type { CrewMember } from '@/lib/crew';
import type { CalendarEvent } from '@/lib/events';

export type RsvpGroups = Record<RsvpGroup, string[]>;

export function findRsvpStatus(event: CalendarEvent, friendId: string) {
  return event.rsvps.find((rsvp) => rsvp.friendId === friendId)?.status ?? null;
}

export function formatRsvpCounts(event: CalendarEvent) {
  const goingCount = countRsvps(event, 'in');
  const maybeCount = countRsvps(event, 'maybe');
  if (goingCount === 0 && maybeCount === 0) return 'No answers yet';
  const counts = [`${goingCount} going`];
  if (maybeCount > 0) counts.push(`${maybeCount} maybe`);
  return counts.join(', ');
}

function countRsvps(event: CalendarEvent, status: RsvpStatus) {
  return event.rsvps.filter((rsvp) => rsvp.status === status).length;
}

export function listGoingFriendIds(event: CalendarEvent) {
  return event.rsvps
    .filter((rsvp) => rsvp.status === 'in')
    .map((rsvp) => rsvp.friendId);
}

/** Lists who can answer a plan: the whole crew, or only the invite list for an invited-only plan. */
export function listPlanAudienceIds(
  event: CalendarEvent,
  crewMembers: CrewMember[],
) {
  if (event.visibility === 'invited') return event.invitedFriendIds;
  return crewMembers.map((crewMember) => crewMember.id);
}

export function groupRsvpsByStatus(
  event: CalendarEvent,
  audienceIds: string[],
): RsvpGroups {
  const statusByFriendId = new Map(
    event.rsvps.map((rsvp) => [rsvp.friendId, rsvp.status]),
  );
  const rsvpGroups: RsvpGroups = { in: [], maybe: [], cant: [], unanswered: [] };
  for (const friendId of audienceIds)
    rsvpGroups[statusByFriendId.get(friendId) ?? 'unanswered'].push(friendId);
  return rsvpGroups;
}

/** Lists the upcoming plans the friend hasn't answered yet, in the order given; plans that have already ended drop off. */
export function listPlansWaitingOnFriend(
  events: CalendarEvent[],
  friendId: string,
  todayIsoDate: string,
) {
  return events.filter(
    (event) =>
      event.endDate >= todayIsoDate && findRsvpStatus(event, friendId) === null,
  );
}
