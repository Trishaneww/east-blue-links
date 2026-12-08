import { PHOTO_BLOB_HOST_SUFFIX, PHOTO_FOLDER } from '@/constants/photos';

export function buildPhotoPathname(eventId: string, photoId: string) {
  return `${buildPhotoFolder(eventId)}${photoId}.jpg`;
}

export function isPhotoPathnameForEvent(pathname: string, eventId: string) {
  return pathname.startsWith(buildPhotoFolder(eventId)) && !pathname.includes('..');
}

/** Checks a photo URL points at our Blob store and at this plan's folder, so a crafted request can't attach someone else's file. */
export function isPhotoUrlForEvent(photoUrl: string, eventId: string) {
  const parsedUrl = URL.parse(photoUrl);
  if (!parsedUrl || parsedUrl.protocol !== 'https:') return false;
  if (!parsedUrl.hostname.endsWith(PHOTO_BLOB_HOST_SUFFIX)) return false;
  return isPhotoPathnameForEvent(decodeURIComponent(parsedUrl.pathname.slice(1)), eventId);
}

function buildPhotoFolder(eventId: string) {
  return `${PHOTO_FOLDER}/${eventId}/`;
}
