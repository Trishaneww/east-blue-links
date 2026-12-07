'use server';

import { and, eq, gt, lt, or } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { COMING_FROM_MAX_LENGTH } from '@/constants/onboarding';
import { db } from '@/db/client';
import { availability, profiles } from '@/db/schema';
import { requireCurrentFriend } from '@/lib/current-friend';
import { findProfile } from '@/lib/profiles';
import { calendarDateSchema } from '@/lib/validation';

const profileSchema = z
  .object({
    homeFrom: calendarDateSchema,
    homeTo: calendarDateSchema,
    comingFrom: z
      .string()
      .trim()
      .max(COMING_FROM_MAX_LENGTH)
      .transform((city) => city || null),
    hasEmailOptIn: z.boolean().optional(),
  })
  .refine(
    (profile) => profile.homeTo >= profile.homeFrom,
    'Heading back must be on or after landing',
  );

export type ProfileInput = z.input<typeof profileSchema>;

export async function saveProfile(input: ProfileInput) {
  const friend = await requireCurrentFriend();
  const profile = profileSchema.parse(input);
  const profileValues = { ...profile, updatedAt: new Date() };

  await db.transaction(async (transaction) => {
    await transaction
      .insert(profiles)
      .values({ friendId: friend.id, ...profileValues })
      .onConflictDoUpdate({ target: profiles.friendId, set: profileValues });
    await transaction
      .delete(availability)
      .where(
        and(
          eq(availability.friendId, friend.id),
          or(
            lt(availability.date, profile.homeFrom),
            gt(availability.date, profile.homeTo),
          ),
        ),
      );
  });

  revalidatePath('/', 'layout');
}

const completeOnboardingSchema = z.object({ hasEmailOptIn: z.boolean() });
export async function completeOnboarding(
  input: z.input<typeof completeOnboardingSchema>,
) {
  const friend = await requireCurrentFriend();
  const { hasEmailOptIn } = completeOnboardingSchema.parse(input);
  const profile = await findProfile(friend.id);
  if (!profile?.homeFrom || !profile.homeTo || !profile.avatarId) {
    throw new Error(
      'Save your home dates and avatar before finishing onboarding',
    );
  }

  const now = new Date();
  await db
    .update(profiles)
    .set({ hasEmailOptIn, onboardedAt: now, updatedAt: now })
    .where(eq(profiles.friendId, friend.id));

  revalidatePath('/', 'layout');
}
