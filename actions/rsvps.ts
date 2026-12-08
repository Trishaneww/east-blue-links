'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { RSVP_STATUSES } from '@/constants/rsvps';
import { db } from '@/db/client';
import { activity, rsvps } from '@/db/schema';
import { requireCurrentFriend } from '@/lib/current-friend';
import { findVisibleEvent } from '@/lib/events';
import { findRsvpStatus } from '@/lib/rsvps';

const rsvpSchema = z.object({
  eventId: z.uuid(),
  status: z.enum(RSVP_STATUSES),
});

export async function setRsvp(eventId: string, status: string) {
  const friend = await requireCurrentFriend();
  const rsvp = rsvpSchema.parse({ eventId, status });
  const event = await findVisibleEvent(friend.id, rsvp.eventId);
  if (!event) throw new Error('No plan to answer');
  const previousStatus = findRsvpStatus(event, friend.id);
  if (previousStatus === rsvp.status) return;

  await db.transaction(async (transaction) => {
    await transaction
      .insert(rsvps)
      .values({ eventId: event.id, friendId: friend.id, status: rsvp.status })
      .onConflictDoUpdate({
        target: [rsvps.eventId, rsvps.friendId],
        set: { status: rsvp.status, updatedAt: new Date() },
      });
    await transaction.insert(activity).values({
      eventId: event.id,
      friendId: friend.id,
      action: 'rsvp',
      changes: { status: [previousStatus, rsvp.status] },
    });
  });

  revalidatePath('/', 'layout');
}
