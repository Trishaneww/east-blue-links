import 'server-only';

import { del } from '@vercel/blob';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';

import {
  MAX_PHOTOS_PER_UPLOAD,
  PHOTO_CONTENT_TYPE,
  PHOTO_MAX_BYTES,
  PHOTO_MAX_HEIGHT,
  PHOTO_MAX_WIDTH,
} from '@/constants/photos';
import { db } from '@/db/client';
import { activity, photos } from '@/db/schema';
import { findVisibleEvent } from '@/lib/events';
import { isPhotoPathnameForEvent, isPhotoUrlForEvent } from '@/lib/photo-paths';

const uploadedPhotoSchema = z.object({
  url: z.url(),
  width: z.int().positive().max(PHOTO_MAX_WIDTH),
  height: z.int().positive().max(PHOTO_MAX_HEIGHT),
});

export type UploadedPhoto = z.infer<typeof uploadedPhotoSchema>;

/** Allows an upload only into a plan's own folder, and only for a plan the friend can see. */
export async function authorizePhotoUpload(friendId: string, pathname: string, clientPayload: string | null) {
  const eventId = z.uuid().parse(clientPayload);
  if (!isPhotoPathnameForEvent(pathname, eventId)) throw new Error('Wrong photo folder');
  if (!(await findVisibleEvent(friendId, eventId))) throw new Error('No plan to add photos to');
  return {
    allowedContentTypes: [PHOTO_CONTENT_TYPE],
    maximumSizeInBytes: PHOTO_MAX_BYTES,
    addRandomSuffix: true,
  };
}

/** Saves uploaded photos to a plan, with one Activity entry for the whole batch. */
export async function recordPhotos(friendId: string, eventId: string, uploadedPhotos: UploadedPhoto[]) {
  const parsedEventId = z.uuid().parse(eventId);
  const parsedPhotos = z
    .array(uploadedPhotoSchema)
    .min(1)
    .max(MAX_PHOTOS_PER_UPLOAD)
    .parse(uploadedPhotos);
  if (!parsedPhotos.every((photo) => isPhotoUrlForEvent(photo.url, parsedEventId))) {
    throw new Error('Photo is not from this plan');
  }
  if (!(await findVisibleEvent(friendId, parsedEventId))) throw new Error('No plan to add photos to');

  await db.transaction(async (transaction) => {
    await transaction
      .insert(photos)
      .values(parsedPhotos.map((photo) => ({ ...photo, eventId: parsedEventId, uploadedBy: friendId })));
    await transaction.insert(activity).values({
      eventId: parsedEventId,
      friendId,
      action: 'photo',
      changes: { count: [null, parsedPhotos.length] },
    });
  });
}

/**
 * Deletes one of the friend's own photos, then its file in Blob.
 * A failed file delete is logged, not thrown: the photo is already gone from the app, and a stray file harms nothing.
 */
export async function deleteUploadedPhoto(friendId: string, photoId: string) {
  const parsedPhotoId = z.uuid().parse(photoId);
  const [deletedPhoto] = await db
    .delete(photos)
    .where(and(eq(photos.id, parsedPhotoId), eq(photos.uploadedBy, friendId)))
    .returning({ url: photos.url });
  if (!deletedPhoto) throw new Error('No photo of yours to delete');

  try {
    await del(deletedPhoto.url);
  } catch (err) {
    console.error('Could not delete the photo file', err);
  }
}
