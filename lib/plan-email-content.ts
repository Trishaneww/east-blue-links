import { EVENT_TYPE_LABELS } from '@/constants/events';
import { DEFAULT_FRIEND_COLOR, FRIEND_COLORS } from '@/constants/friend-colors';
import { RSVP_STATUSES, type RsvpStatus } from '@/constants/rsvps';
import type { PlanEmailFriend, PlanEmailProps } from '@/emails/plan-email';
import { buildAppUrl } from '@/lib/app-url';
import { buildCrewMembersById, type CrewMember } from '@/lib/crew';
import { formatEventDates, formatEventTime } from '@/lib/event-schedule';
import type { CalendarEvent } from '@/lib/events';
import { formatInitial } from '@/lib/formatters';
import { listGoingFriendIds, listPlanAudienceIds } from '@/lib/rsvps';

export type PlanEmailType = 'invite' | 'update';
export interface PlanEmailContent {
  subject: string;
  props: PlanEmailProps;
}

interface PlanEmailOptions {
  type: PlanEmailType;
  event: CalendarEvent;
  previousEvent: CalendarEvent | null;
  actor: CrewMember;
  recipientToken: string;
  crewMembers: CrewMember[];
}

/** Lists who gets a plan's email: everyone who can see the plan and hasn't turned emails off, apart from whoever made the change. */
export function listPlanEmailRecipientIds(
  event: CalendarEvent,
  crewMembers: CrewMember[],
  actorId: string,
) {
  const audienceIds = new Set(listPlanAudienceIds(event, crewMembers));
  return crewMembers
    .filter(
      (crewMember) =>
        audienceIds.has(crewMember.id) &&
        crewMember.id !== actorId &&
        crewMember.hasEmailOptIn,
    )
    .map((crewMember) => crewMember.id);
}

export function buildPlanEmailContent({
  type,
  event,
  previousEvent,
  actor,
  recipientToken,
  crewMembers,
}: PlanEmailOptions): PlanEmailContent {
  const dateLabel = formatEventDates(event);
  const crewMembersById = buildCrewMembersById(crewMembers);
  const goingFriendIds = listGoingFriendIds(event);
  const audienceSize = listPlanAudienceIds(event, crewMembers).length;
  const isInvite = type === 'invite';

  return {
    subject: isInvite
      ? `${actor.name} added ${event.title}`
      : `${event.title} moved to ${dateLabel}`,
    props: {
      previewText: isInvite
        ? `${actor.name} added ${event.title} on ${dateLabel}`
        : `${event.title} is now ${formatEventWhenLabel(event)}`,
      heading: isInvite ? 'You’re invited' : 'Plan changed',
      subheading: isInvite
        ? `${actor.name} added a new ${EVENT_TYPE_LABELS[event.type].toLowerCase()}`
        : `${actor.name} changed when it’s happening`,
      summary: event.notes ? `${event.title}. ${event.notes}` : event.title,
      dateLabel,
      timeLabel: formatEventTime(event),
      previousWhenLabel: previousEvent
        ? `Was ${formatEventWhenLabel(previousEvent)}`
        : null,
      location: event.location,
      goingFriends: goingFriendIds.flatMap((friendId) => {
        const crewMember = crewMembersById.get(friendId);
        return crewMember ? [buildPlanEmailFriend(crewMember)] : [];
      }),
      goingLabel: `${goingFriendIds.length} of ${audienceSize} going so far`,
      rsvpUrls: buildRsvpUrls(event.id, recipientToken),
      calendarUrl: buildAppUrl('/'),
      headerImageUrl: buildAppUrl('/email/plan-header.png'),
    },
  };
}

function formatEventWhenLabel(event: CalendarEvent) {
  const dates = formatEventDates(event);
  return event.isAllDay || !event.startTime
    ? dates
    : `${dates} · ${formatEventTime(event)}`;
}

function buildPlanEmailFriend(crewMember: CrewMember): PlanEmailFriend {
  return {
    id: crewMember.id,
    name: crewMember.name,
    initial: formatInitial(crewMember.name),
    avatarUrl: crewMember.avatarId
      ? buildAppUrl(`/avatars/${crewMember.avatarId}.png`)
      : null,
    color: FRIEND_COLORS[crewMember.id] ?? DEFAULT_FRIEND_COLOR,
  };
}

function buildRsvpUrls(eventId: string, recipientToken: string) {
  const rsvpUrlEntries = RSVP_STATUSES.map((status) => [
    status,
    buildAppUrl(
      `/rsvp/${eventId}/${status}?token=${encodeURIComponent(recipientToken)}`,
    ),
  ]);
  return Object.fromEntries(rsvpUrlEntries) as Record<RsvpStatus, string>;
}
