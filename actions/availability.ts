'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { db } from '@/db/client';
import { availability } from '@/db/schema';
import { buildHomeAvailabilityRows } from '@/lib/availability';
import { requireCurrentFriend } from '@/lib/current-friend';
import { findProfile } from '@/lib/profiles';
import { calendarDateSchema } from '@/lib/validation';

const busyDatesSchema = z.array(calendarDateSchema);

export async function saveBusyDates(busyDates: string[]) {
  const friend = await requireCurrentFriend();
  const busyDateSet = new Set(busyDatesSchema.parse(busyDates));
  const profile = await findProfile(friend.id);
  if (!profile?.homeFrom || !profile.homeTo)
    throw new Error('Save your home dates before your busy days');

  const availabilityRows = buildHomeAvailabilityRows(
    friend.id,
    { homeFrom: profile.homeFrom, homeTo: profile.homeTo },
    busyDateSet,
  );
  await db.transaction(async (transaction) => {
    await transaction
      .delete(availability)
      .where(eq(availability.friendId, friend.id));
    await transaction.insert(availability).values(availabilityRows);
  });

  revalidatePath('/', 'layout');
}
