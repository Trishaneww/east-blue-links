import 'server-only';

import { and, desc, eq, inArray, isNull, or, type SQL } from 'drizzle-orm';

import type { ActivityAction } from '@/constants/activity';
import type { EventType } from '@/constants/events';
import { db } from '@/db/client';
import { activity, events } from '@/db/schema';
import { buildVisibleToFriendCondition } from '@/lib/events';

export type ActivityChange = [previousValue: unknown, nextValue: unknown];
export type ActivityChanges = Record<string, ActivityChange>;
export interface ActivityEntry {
  id: string;
  action: ActivityAction;
  friendId: string;
  eventId: string | null;
  eventTitle: string | null;
  eventType: EventType | null;
  isEventDeleted: boolean;
  changes: ActivityChanges | null;
  createdAt: Date;
}

interface ActivityQuery {
  actions?: ActivityAction[] | null;
  eventId?: string;
  limit: number;
}

/** Lists activity newest first. Entries about an invited-only plan are left out for anyone not invited to it. */
export async function listActivityEntries(
  friendId: string,
  { actions, eventId, limit }: ActivityQuery,
): Promise<ActivityEntry[]> {
  const conditions: SQL[] = [
    or(isNull(activity.eventId), buildVisibleToFriendCondition(friendId))!,
  ];
  if (actions) conditions.push(inArray(activity.action, actions));
  if (eventId) conditions.push(eq(activity.eventId, eventId));

  const activityRows = await db
    .select({
      id: activity.id,
      action: activity.action,
      friendId: activity.friendId,
      eventId: activity.eventId,
      eventTitle: events.title,
      eventType: events.type,
      eventDeletedAt: events.deletedAt,
      changes: activity.changes,
      createdAt: activity.createdAt,
    })
    .from(activity)
    .leftJoin(events, eq(activity.eventId, events.id))
    .where(and(...conditions))
    .orderBy(desc(activity.createdAt))
    .limit(limit);

  return activityRows.map(({ eventDeletedAt, ...activityRow }) => ({
    ...activityRow,
    isEventDeleted: Boolean(eventDeletedAt),
  }));
}
