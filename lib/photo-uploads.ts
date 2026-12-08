import { upload } from '@vercel/blob/client';

import { PHOTO_CONTENT_TYPE, PHOTO_UPLOAD_URL } from '@/constants/photos';
import { buildPhotoPathname } from '@/lib/photo-paths';
import { resizePhoto } from '@/lib/photo-resize';

export async function uploadPhoto(eventId: string, photoFile: File) {
  const resizedPhoto = await resizePhoto(photoFile);
  const blob = await upload(buildPhotoPathname(eventId, crypto.randomUUID()), resizedPhoto.jpegBlob, {
    access: 'public',
    contentType: PHOTO_CONTENT_TYPE,
    handleUploadUrl: PHOTO_UPLOAD_URL,
    clientPayload: eventId,
  });
  return { url: blob.url, width: resizedPhoto.width, height: resizedPhoto.height };
}
