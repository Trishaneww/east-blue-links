import { parseISO, subDays } from 'date-fns';

import { RSVP_STATUS_PHRASES } from '@/constants/activity';
import type { AvatarId } from '@/constants/avatars';
import {
  EVENT_TYPE_LABELS,
  EVENT_VISIBILITY_OPTIONS,
  type EventType,
} from '@/constants/events';
import type { RsvpStatus } from '@/constants/rsvps';
import type { ActivityChanges, ActivityEntry } from '@/lib/activity';
import { findAvatarOption } from '@/lib/avatars';
import { formatCrewMemberName, type CrewMember } from '@/lib/crew';
import {
  formatIsoDate,
  formatNameList,
  formatShortTimeOfDay,
  formatTimestampDate,
  formatWeekdayDateRange,
  formatWeekdayMonthDay,
} from '@/lib/formatters';

export interface ActivityDescription {
  verb: string;
  subject: string | null;
  isSubjectDeleted: boolean;
  diffs: string[];
}

export function describeActivityEntry(
  entry: ActivityEntry,
  crewMembersById: Map<string, CrewMember>,
  { isInsidePlan = false } = {},
): ActivityDescription {
  const subject = isInsidePlan
    ? `this ${findEventTypeLabel(entry.eventType).toLowerCase()}`
    : entry.eventTitle;
  const changes = entry.changes ?? {};

  switch (entry.action) {
    case 'created':
      return { verb: 'added', subject, isSubjectDeleted: false, diffs: [] };
    case 'edited':
      return {
        verb: findEditVerb(changes),
        subject,
        isSubjectDeleted: false,
        diffs: buildChangeDiffs(changes, crewMembersById),
      };
    case 'deleted':
      return {
        verb: 'deleted',
        subject,
        isSubjectDeleted: !isInsidePlan,
        diffs: [],
      };
    case 'restored':
      return {
        verb: 'brought back',
        subject,
        isSubjectDeleted: false,
        diffs: [],
      };
    case 'rsvp':
      return {
        verb:
          RSVP_STATUS_PHRASES[changes.status?.[1] as RsvpStatus] ?? 'answered',
        subject,
        isSubjectDeleted: false,
        diffs: [],
      };
    case 'photo':
      return {
        verb: formatPhotoVerb(Number(changes.count?.[1] ?? 1)),
        subject,
        isSubjectDeleted: false,
        diffs: [],
      };
    case 'avatar':
      return {
        verb: 'picked',
        subject:
          findAvatarOption((changes.avatarId?.[1] ?? null) as AvatarId | null)
            ?.name ?? 'a new avatar',
        isSubjectDeleted: false,
        diffs: [],
      };
  }
}

export function groupActivityEntriesByDay(
  entries: ActivityEntry[],
  todayIsoDate: string,
) {
  const yesterdayIsoDate = formatIsoDate(subDays(parseISO(todayIsoDate), 1));
  const groups: { label: string; entries: ActivityEntry[] }[] = [];

  for (const entry of entries) {
    const entryIsoDate = formatTimestampDate(entry.createdAt);
    const label =
      entryIsoDate === todayIsoDate
        ? 'Today'
        : entryIsoDate === yesterdayIsoDate
          ? 'Yesterday'
          : formatWeekdayMonthDay(entryIsoDate);
    const lastGroup = groups.at(-1);
    if (lastGroup?.label === label) lastGroup.entries.push(entry);
    else groups.push({ label, entries: [entry] });
  }
  return groups;
}

/** Lists the deletes that can still be undone: the newest delete of each plan that is still deleted. */
export function listRestorableEntryIds(entries: ActivityEntry[]) {
  const seenEventIds = new Set<string>();
  const restorableEntryIds = new Set<string>();
  for (const entry of entries) {
    if (!entry.eventId || seenEventIds.has(entry.eventId)) continue;
    if (entry.action === 'deleted' || entry.action === 'restored')
      seenEventIds.add(entry.eventId);
    if (entry.action === 'deleted' && entry.isEventDeleted)
      restorableEntryIds.add(entry.id);
  }
  return restorableEntryIds;
}

function findEventTypeLabel(eventType: EventType | null) {
  return eventType ? EVENT_TYPE_LABELS[eventType] : 'Plan';
}

function findEditVerb(changes: ActivityChanges) {
  const changedFields = Object.keys(changes);
  const isOnlyDateChange = changedFields.every(
    (field) => field === 'startDate' || field === 'endDate',
  );
  if (isOnlyDateChange) return 'moved';
  if (changedFields.length === 1 && changedFields[0] === 'title')
    return 'renamed';
  return 'changed';
}

function buildChangeDiffs(
  changes: ActivityChanges,
  crewMembersById: Map<string, CrewMember>,
) {
  const diffs: string[] = [];

  if (changes.title) diffs.push(`${changes.title[0]} → ${changes.title[1]}`);
  if (changes.type)
    diffs.push(
      `${findEventTypeLabel(changes.type[0] as EventType)} → ${findEventTypeLabel(changes.type[1] as EventType)}`,
    );

  if (changes.startDate && changes.endDate) {
    const [previousStartDate, nextStartDate] = changes.startDate as [
      string,
      string,
    ];
    const [previousEndDate, nextEndDate] = changes.endDate as [string, string];
    diffs.push(
      `${formatWeekdayDateRange(previousStartDate, previousEndDate)} → ${formatWeekdayDateRange(nextStartDate, nextEndDate)}`,
    );
  } else if (changes.startDate) {
    diffs.push(
      `Starts ${formatWeekdayMonthDay(String(changes.startDate[0]))} → ${formatWeekdayMonthDay(String(changes.startDate[1]))}`,
    );
  } else if (changes.endDate) {
    diffs.push(
      `Ends ${formatWeekdayMonthDay(String(changes.endDate[0]))} → ${formatWeekdayMonthDay(String(changes.endDate[1]))}`,
    );
  }

  if (changes.isAllDay || changes.startTime) {
    diffs.push(
      `${formatStartLabel(changes, 0)} → ${formatStartLabel(changes, 1)}`,
    );
  } else if (changes.endTime) {
    diffs.push(
      `Ends ${formatOptionalTime(changes.endTime[0])} → ${formatOptionalTime(changes.endTime[1])}`,
    );
  }

  if (changes.location)
    diffs.push(
      `${changes.location[0] ?? 'No place'} → ${changes.location[1] ?? 'No place'}`,
    );
  if (changes.notes) diffs.push('Updated the notes');

  if (changes.visibility) {
    diffs.push(
      `${formatVisibilityLabel(changes.visibility[0])} → ${formatVisibilityLabel(changes.visibility[1])}`,
    );
  }
  const nextInvitedFriendIds = changes.invitedFriendIds?.[1] as
    | string[]
    | undefined;
  if (nextInvitedFriendIds?.length) {
    const invitedNames = nextInvitedFriendIds.map((friendId) =>
      formatCrewMemberName(crewMembersById, friendId),
    );
    diffs.push(`Invited ${formatNameList(invitedNames)}`);
  }

  return diffs;
}

function formatStartLabel(changes: ActivityChanges, side: 0 | 1) {
  const isAllDay = changes.isAllDay ? Boolean(changes.isAllDay[side]) : false;
  if (isAllDay) return 'All day';
  return formatOptionalTime(changes.startTime?.[side]);
}

function formatOptionalTime(time: unknown) {
  return typeof time === 'string' && time
    ? formatShortTimeOfDay(time)
    : 'No time';
}

function formatVisibilityLabel(visibility: unknown) {
  return (
    EVENT_VISIBILITY_OPTIONS.find((option) => option.value === visibility)
      ?.label ?? String(visibility)
  );
}

function formatPhotoVerb(photoCount: number) {
  return photoCount > 1 ? `added ${photoCount} photos to` : 'added a photo to';
}
