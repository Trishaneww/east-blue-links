import 'server-only';

import { and, desc, eq, isNull } from 'drizzle-orm';

import { db } from '@/db/client';
import { events, photos } from '@/db/schema';
import { buildVisibleToFriendCondition } from '@/lib/events';

export type Photo = typeof photos.$inferSelect;
export interface ScrapbookPhoto extends Photo {
  event: { id: string; title: string; startDate: string; endDate: string };
}

export async function listPlanPhotos(eventId: string) {
  return db
    .select()
    .from(photos)
    .where(eq(photos.eventId, eventId))
    .orderBy(desc(photos.createdAt));
}

export async function listScrapbookPhotos(
  friendId: string,
): Promise<ScrapbookPhoto[]> {
  return db
    .select({
      id: photos.id,
      eventId: photos.eventId,
      url: photos.url,
      uploadedBy: photos.uploadedBy,
      width: photos.width,
      height: photos.height,
      createdAt: photos.createdAt,
      event: {
        id: events.id,
        title: events.title,
        startDate: events.startDate,
        endDate: events.endDate,
      },
    })
    .from(photos)
    .innerJoin(events, eq(photos.eventId, events.id))
    .where(
      and(isNull(events.deletedAt), buildVisibleToFriendCondition(friendId)),
    )
    .orderBy(desc(photos.createdAt));
}
