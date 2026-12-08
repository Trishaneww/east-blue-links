import 'server-only';

import { z } from 'zod';

import { RSVP_STATUSES } from '@/constants/rsvps';
import { db } from '@/db/client';
import { activity, rsvps } from '@/db/schema';
import { findVisibleEvent } from '@/lib/events';
import { findRsvpStatus } from '@/lib/rsvps';

const rsvpSchema = z.object({
  eventId: z.uuid(),
  status: z.enum(RSVP_STATUSES),
});

export async function recordRsvp(
  friendId: string,
  eventId: string,
  status: string,
) {
  const rsvp = rsvpSchema.parse({ eventId, status });
  const event = await findVisibleEvent(friendId, rsvp.eventId);
  if (!event) throw new Error('No plan to answer');
  const previousStatus = findRsvpStatus(event, friendId);
  if (previousStatus === rsvp.status) return;

  await db.transaction(async (transaction) => {
    await transaction
      .insert(rsvps)
      .values({ eventId: event.id, friendId, status: rsvp.status })
      .onConflictDoUpdate({
        target: [rsvps.eventId, rsvps.friendId],
        set: { status: rsvp.status, updatedAt: new Date() },
      });
    await transaction.insert(activity).values({
      eventId: event.id,
      friendId,
      action: 'rsvp',
      changes: { status: [previousStatus, rsvp.status] },
    });
  });
}
