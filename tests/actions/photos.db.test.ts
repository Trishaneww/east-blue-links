import { del } from '@vercel/blob';
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { addPhotos, deletePhoto } from '@/actions/photos';
import { db } from '@/db/client';
import { activity, photos } from '@/db/schema';
import { requireCurrentFriend } from '@/lib/current-friend';
import { authorizePhotoUpload } from '@/lib/photo-records';
import { listScrapbookPhotos } from '@/lib/photos';
import { insertEvent, resetDatabase } from '../support/database';

vi.mock('@vercel/blob', () => ({ del: vi.fn() }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/current-friend', () => ({ requireCurrentFriend: vi.fn() }));

const STORE_URL = 'https://abc123.public.blob.vercel-storage.com';

function signInAs(friendId: string) {
  vi.mocked(requireCurrentFriend).mockResolvedValue({
    id: friendId,
  } as Awaited<ReturnType<typeof requireCurrentFriend>>);
}

function buildUploadedPhoto(eventId: string, photoId: string) {
  return { url: `${STORE_URL}/photos/${eventId}/${photoId}-Ab12.jpg`, width: 1600, height: 1200 };
}

beforeEach(async () => {
  vi.clearAllMocks();
  await resetDatabase();
  signInAs('justin');
});

afterAll(async () => {
  await db.$client.end();
});

describe('addPhotos', () => {
  it('saves the photos and logs one Activity entry for the batch', async () => {
    const event = await insertEvent();

    await addPhotos(event.id, [buildUploadedPhoto(event.id, 'a'), buildUploadedPhoto(event.id, 'b')]);

    const savedPhotos = await db.select({ uploadedBy: photos.uploadedBy, eventId: photos.eventId }).from(photos);
    expect(savedPhotos).toEqual([
      { uploadedBy: 'justin', eventId: event.id },
      { uploadedBy: 'justin', eventId: event.id },
    ]);
    expect(await db.select({ action: activity.action, changes: activity.changes }).from(activity)).toEqual([
      { action: 'photo', changes: { count: [null, 2] } },
    ]);
  });

  it('refuses a photo from another plan’s folder or another site', async () => {
    const event = await insertEvent();
    const otherEvent = await insertEvent();

    await expect(addPhotos(event.id, [buildUploadedPhoto(otherEvent.id, 'a')])).rejects.toThrow();
    await expect(
      addPhotos(event.id, [{ url: `https://example.com/photos/${event.id}/a.jpg`, width: 10, height: 10 }]),
    ).rejects.toThrow();
    expect(await db.select().from(photos)).toEqual([]);
  });

  it('refuses photos on a plan the friend can’t see', async () => {
    const hiddenEvent = await insertEvent({ visibility: 'invited', invitedFriendIds: ['trishane'] });

    await expect(addPhotos(hiddenEvent.id, [buildUploadedPhoto(hiddenEvent.id, 'a')])).rejects.toThrow();
    expect(await db.select().from(photos)).toEqual([]);
  });
});

describe('deletePhoto', () => {
  it('deletes the uploader’s own photo and its file', async () => {
    const event = await insertEvent();
    const uploadedPhoto = buildUploadedPhoto(event.id, 'a');
    const [savedPhoto] = await db
      .insert(photos)
      .values({ eventId: event.id, ...uploadedPhoto, uploadedBy: 'justin' })
      .returning();

    await deletePhoto(savedPhoto.id);

    expect(await db.select().from(photos)).toEqual([]);
    expect(del).toHaveBeenCalledWith(uploadedPhoto.url);
  });

  it('refuses to delete someone else’s photo', async () => {
    const event = await insertEvent();
    const [savedPhoto] = await db
      .insert(photos)
      .values({ eventId: event.id, ...buildUploadedPhoto(event.id, 'a'), uploadedBy: 'trishane' })
      .returning();

    await expect(deletePhoto(savedPhoto.id)).rejects.toThrow();
    expect(await db.select({ id: photos.id }).from(photos)).toEqual([{ id: savedPhoto.id }]);
    expect(del).not.toHaveBeenCalled();
  });
});

describe('authorizePhotoUpload', () => {
  it('allows JPEG uploads into a visible plan’s folder', async () => {
    const event = await insertEvent();

    await expect(authorizePhotoUpload('justin', `photos/${event.id}/a.jpg`, event.id)).resolves.toMatchObject({
      allowedContentTypes: ['image/jpeg'],
      addRandomSuffix: true,
    });
  });

  it('refuses another folder, a missing plan or a hidden plan', async () => {
    const event = await insertEvent();
    const hiddenEvent = await insertEvent({ visibility: 'invited', invitedFriendIds: ['trishane'] });

    await expect(authorizePhotoUpload('justin', 'photos/other/a.jpg', event.id)).rejects.toThrow();
    await expect(authorizePhotoUpload('justin', `photos/${event.id}/a.jpg`, null)).rejects.toThrow();
    await expect(
      authorizePhotoUpload('justin', `photos/${hiddenEvent.id}/a.jpg`, hiddenEvent.id),
    ).rejects.toThrow();
  });
});

describe('listScrapbookPhotos', () => {
  it('leaves out photos from hidden and deleted plans', async () => {
    const event = await insertEvent({ title: 'Skating' });
    const hiddenEvent = await insertEvent({ visibility: 'invited', invitedFriendIds: ['trishane'] });
    const deletedEvent = await insertEvent({ deletedAt: new Date() });
    await db.insert(photos).values(
      [event, hiddenEvent, deletedEvent].map((photoEvent) => ({
        eventId: photoEvent.id,
        ...buildUploadedPhoto(photoEvent.id, 'a'),
        uploadedBy: 'trishane',
      })),
    );

    const scrapbookPhotos = await listScrapbookPhotos('justin');
    expect(scrapbookPhotos.map((photo) => photo.event.title)).toEqual(['Skating']);
  });
});
