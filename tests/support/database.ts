import { sql } from 'drizzle-orm';

import { db } from '@/db/client';
import { eventInvites, events, profiles } from '@/db/schema';

export async function resetDatabase() {
  await db.execute(
    sql`TRUNCATE photos, activity, rsvps, event_invites, events, availability, profiles CASCADE`,
  );
}

export async function insertEvent(
  overrides: Partial<typeof events.$inferInsert> & { invitedFriendIds?: string[] } = {},
) {
  const { invitedFriendIds = [], ...eventOverrides } = overrides;
  const [event] = await db
    .insert(events)
    .values({
      title: 'Wings at Boston Pizza',
      startDate: '2026-12-23',
      endDate: '2026-12-23',
      startTime: '20:00:00',
      createdBy: 'trishane',
      ...eventOverrides,
    })
    .returning();
  if (invitedFriendIds.length > 0)
    await db
      .insert(eventInvites)
      .values(invitedFriendIds.map((friendId) => ({ eventId: event.id, friendId })));
  return event;
}

export async function insertProfile(
  overrides: Partial<typeof profiles.$inferInsert> & Pick<typeof profiles.$inferInsert, 'friendId'>,
) {
  await db.insert(profiles).values({
    homeFrom: '2026-12-01',
    homeTo: '2027-01-31',
    ...overrides,
  });
}
