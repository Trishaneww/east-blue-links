import { describe, expect, it } from 'vitest';

import { buildPhotoPathname, isPhotoPathnameForEvent, isPhotoUrlForEvent } from '@/lib/photo-paths';

const EVENT_ID = '00000000-0000-4000-8000-000000000001';
const OTHER_EVENT_ID = '00000000-0000-4000-8000-000000000002';
const STORE_URL = 'https://abc123.public.blob.vercel-storage.com';

describe('photo paths', () => {
  it('keeps each plan’s photos in its own folder', () => {
    const pathname = buildPhotoPathname(EVENT_ID, 'photo-1');
    expect(pathname).toBe(`photos/${EVENT_ID}/photo-1.jpg`);
    expect(isPhotoPathnameForEvent(pathname, EVENT_ID)).toBe(true);
    expect(isPhotoPathnameForEvent(pathname, OTHER_EVENT_ID)).toBe(false);
    expect(isPhotoPathnameForEvent(`photos/${EVENT_ID}/../${OTHER_EVENT_ID}/x.jpg`, EVENT_ID)).toBe(false);
  });

  it('accepts only https photo URLs from the Blob store in that plan’s folder', () => {
    expect(isPhotoUrlForEvent(`${STORE_URL}/photos/${EVENT_ID}/photo-1-Xy12.jpg`, EVENT_ID)).toBe(true);
    expect(isPhotoUrlForEvent(`${STORE_URL}/photos/${OTHER_EVENT_ID}/photo-1.jpg`, EVENT_ID)).toBe(false);
    expect(isPhotoUrlForEvent(`https://example.com/photos/${EVENT_ID}/photo-1.jpg`, EVENT_ID)).toBe(false);
    expect(isPhotoUrlForEvent(`http://abc123.public.blob.vercel-storage.com/photos/${EVENT_ID}/a.jpg`, EVENT_ID)).toBe(false);
    expect(isPhotoUrlForEvent('not a url', EVENT_ID)).toBe(false);
  });
});
