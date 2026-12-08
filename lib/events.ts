import 'server-only';

import {
  and,
  asc,
  eq,
  exists,
  inArray,
  isNotNull,
  isNull,
  or,
  sql,
  type SQL,
} from 'drizzle-orm';

import { db } from '@/db/client';
import type { RsvpStatus } from '@/constants/rsvps';
import { eventInvites, events, rsvps } from '@/db/schema';

export type EventRow = typeof events.$inferSelect;

export interface EventRsvp {
  friendId: string;
  status: RsvpStatus;
}

export interface CalendarEvent extends EventRow {
  invitedFriendIds: string[];
  rsvps: EventRsvp[];
}

/**
 * Builds the condition that hides invited-only plans from everyone who isn't on the invite list.
 * Every read and every action goes through it, so a hidden plan never leaks through the UI or a crafted request.
 */
export function buildVisibleToFriendCondition(friendId: string): SQL {
  return or(
    eq(events.visibility, 'everyone'),
    exists(
      db
        .select({ friendId: eventInvites.friendId })
        .from(eventInvites)
        .where(
          and(
            eq(eventInvites.eventId, events.id),
            eq(eventInvites.friendId, friendId),
          ),
        ),
    ),
  )!;
}

export async function listVisibleEvents(friendId: string) {
  const eventRows = await db
    .select()
    .from(events)
    .where(
      and(isNull(events.deletedAt), buildVisibleToFriendCondition(friendId)),
    )
    .orderBy(
      asc(events.startDate),
      sql`${events.startTime} ASC NULLS FIRST`,
      asc(events.createdAt),
    );
  return enrichWithInvitesAndRsvps(eventRows);
}

export async function listVisibleTrips(friendId: string) {
  return db
    .select({
      id: events.id,
      title: events.title,
      startDate: events.startDate,
      endDate: events.endDate,
    })
    .from(events)
    .where(
      and(
        eq(events.type, 'trip'),
        isNull(events.deletedAt),
        buildVisibleToFriendCondition(friendId),
      ),
    )
    .orderBy(asc(events.startDate));
}

export async function findVisibleEvent(
  friendId: string,
  eventId: string,
  { isDeleted = false } = {},
) {
  const [eventRow] = await db
    .select()
    .from(events)
    .where(
      and(
        eq(events.id, eventId),
        isDeleted ? isNotNull(events.deletedAt) : isNull(events.deletedAt),
        buildVisibleToFriendCondition(friendId),
      ),
    );
  if (!eventRow) return null;
  const [calendarEvent] = await enrichWithInvitesAndRsvps([eventRow]);
  return calendarEvent;
}

async function enrichWithInvitesAndRsvps(
  eventRows: EventRow[],
): Promise<CalendarEvent[]> {
  const eventIds = eventRows.map((event) => event.id);
  const invitedEventIds = eventRows
    .filter((event) => event.visibility === 'invited')
    .map((event) => event.id);
  const [inviteRows, rsvpRows] = await Promise.all([
    invitedEventIds.length
      ? db
          .select()
          .from(eventInvites)
          .where(inArray(eventInvites.eventId, invitedEventIds))
      : [],
    eventIds.length
      ? db
          .select()
          .from(rsvps)
          .where(inArray(rsvps.eventId, eventIds))
          .orderBy(asc(rsvps.updatedAt))
      : [],
  ]);

  const invitedFriendIdsByEventId = groupByEventId(inviteRows, (invite) => invite.friendId);
  const rsvpsByEventId = groupByEventId(rsvpRows, (rsvp) => ({
    friendId: rsvp.friendId,
    status: rsvp.status,
  }));

  return eventRows.map((event) => ({
    ...event,
    invitedFriendIds: (invitedFriendIdsByEventId.get(event.id) ?? []).sort(),
    rsvps: rsvpsByEventId.get(event.id) ?? [],
  }));
}

function groupByEventId<Row extends { eventId: string }, Value>(
  rows: Row[],
  pickValue: (row: Row) => Value,
) {
  const valuesByEventId = new Map<string, Value[]>();
  for (const row of rows) {
    const values = valuesByEventId.get(row.eventId) ?? [];
    values.push(pickValue(row));
    valuesByEventId.set(row.eventId, values);
  }
  return valuesByEventId;
}
