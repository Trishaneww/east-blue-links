'use server';

import { revalidatePath } from 'next/cache';
import { redirect, RedirectType } from 'next/navigation';

import { requireCurrentFriend } from '@/lib/current-friend';
import { findFriendByToken } from '@/lib/friends';
import { recordRsvp } from '@/lib/rsvp-records';
import { startSession } from '@/lib/session';
import { personalTokenSchema } from '@/lib/validation';

export async function setRsvp(eventId: string, status: string) {
  const friend = await requireCurrentFriend();
  await recordRsvp(friend.id, eventId, status);
  revalidatePath('/', 'layout');
}

/** Saves an answer confirmed from an email link. The personal token also signs the friend in on this device. */
export async function confirmEmailRsvp(token: string, eventId: string, formData: FormData) {
  const parsedToken = personalTokenSchema.safeParse(token);
  const friend = parsedToken.success ? findFriendByToken(parsedToken.data) : undefined;
  if (!friend) redirect('/ask-for-your-link');

  const status = String(formData.get('status'));
  const isRecorded = await recordRsvp(friend.id, eventId, status).then(
    () => true,
    () => false,
  );
  if (!isRecorded) redirect('/');

  await startSession(friend.id, friend.tokenVersion);
  revalidatePath('/', 'layout');
  redirect(`/plans/${eventId}?rsvp=${status}`, RedirectType.replace);
}
