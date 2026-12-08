'use server';

import { revalidatePath } from 'next/cache';

import { requireCurrentFriend } from '@/lib/current-friend';
import { recordPhotos, type UploadedPhoto } from '@/lib/photo-records';

export async function addPhotos(eventId: string, uploadedPhotos: UploadedPhoto[]) {
  const friend = await requireCurrentFriend();
  await recordPhotos(friend.id, eventId, uploadedPhotos);
  revalidatePath('/', 'layout');
}
