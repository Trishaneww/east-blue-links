'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { AVAILABILITY_STATUSES } from '@/constants/availability';
import { db } from '@/db/client';
import { availability } from '@/db/schema';
import { buildHomeAvailabilityRows } from '@/lib/availability';
import { isDateWithin } from '@/lib/calendar-grid';
import { requireCurrentFriend } from '@/lib/current-friend';
import { findProfile } from '@/lib/profiles';
import { calendarDateSchema } from '@/lib/validation';

const busyDatesSchema = z.array(calendarDateSchema);
const availabilityDaySchema = z.object({
  date: calendarDateSchema,
  status: z.enum(AVAILABILITY_STATUSES),
});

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

export async function setAvailability(date: string, status: string) {
  const friend = await requireCurrentFriend();
  const availabilityDay = availabilityDaySchema.parse({ date, status });
  const profile = await findProfile(friend.id);
  if (
    profile?.homeFrom &&
    profile.homeTo &&
    !isDateWithin(availabilityDay.date, profile.homeFrom, profile.homeTo)
  )
    throw new Error('That day is outside your home dates');

  await db
    .insert(availability)
    .values({ friendId: friend.id, ...availabilityDay })
    .onConflictDoUpdate({
      target: [availability.friendId, availability.date],
      set: { status: availabilityDay.status },
    });

  revalidatePath('/free-days');
}
