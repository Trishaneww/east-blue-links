'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { AVATAR_IDS, type AvatarId } from '@/constants/avatars';
import { db } from '@/db/client';
import { activity, profiles } from '@/db/schema';
import { requireCurrentFriend } from '@/lib/current-friend';
import { isUniqueViolation } from '@/lib/database-errors';
import { listAvatarClaims, type AvatarClaim } from '@/lib/profiles';

export type ClaimAvatarResult =
  | { type: 'claimed'; avatarClaims: AvatarClaim[] }
  | { type: 'taken'; takenByName: string; avatarClaims: AvatarClaim[] };

export async function claimAvatar(
  avatarId: AvatarId,
): Promise<ClaimAvatarResult> {
  const friend = await requireCurrentFriend();
  const claimedAvatarId = z.enum(AVATAR_IDS).parse(avatarId);

  try {
    await db.transaction(async (transaction) => {
      const [currentProfile] = await transaction
        .select({ avatarId: profiles.avatarId })
        .from(profiles)
        .where(eq(profiles.friendId, friend.id));
      const previousAvatarId = currentProfile?.avatarId ?? null;
      if (previousAvatarId === claimedAvatarId) return;

      await transaction
        .insert(profiles)
        .values({ friendId: friend.id, avatarId: claimedAvatarId })
        .onConflictDoUpdate({
          target: profiles.friendId,
          set: { avatarId: claimedAvatarId, updatedAt: new Date() },
        });
      await transaction.insert(activity).values({
        friendId: friend.id,
        action: 'avatar',
        changes: { avatarId: [previousAvatarId, claimedAvatarId] },
      });
    });
  } catch (error) {
    if (!isUniqueViolation(error, 'profiles_avatar_id_unique')) throw error;
    const avatarClaims = await listAvatarClaims();
    const takenByName =
      avatarClaims.find((claim) => claim.avatarId === claimedAvatarId)
        ?.friendName ?? 'someone';
    return { type: 'taken', takenByName, avatarClaims };
  }

  revalidatePath('/', 'layout');
  return { type: 'claimed', avatarClaims: await listAvatarClaims() };
}

export async function loadAvatarClaims() {
  await requireCurrentFriend();
  return listAvatarClaims();
}
