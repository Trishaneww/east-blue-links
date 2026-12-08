import { describe, expect, it } from 'vitest';

import type { ScrapbookPhoto } from '@/lib/photos';
import {
  buildPhotoPlanOptions,
  buildScrapbookPreview,
  countPhotosByPlan,
  groupPhotosByPlan,
  listPhotoPlanSuggestions,
  listPhotoZipEntries,
} from '@/lib/scrapbook';

const SKATING = { id: 'skating', title: 'Skating at Town Square!', startDate: '2026-12-20', endDate: '2026-12-20' };
const BOWLING = { id: 'bowling', title: 'Bowling night', startDate: '2026-12-23', endDate: '2026-12-23' };

function buildScrapbookPhoto(id: string, event: ScrapbookPhoto['event']): ScrapbookPhoto {
  return {
    id,
    eventId: event.id,
    url: `https://abc.public.blob.vercel-storage.com/photos/${event.id}/${id}.jpg`,
    uploadedBy: 'justin',
    width: 1600,
    height: 1200,
    createdAt: new Date('2026-12-21T12:00:00Z'),
    event,
  };
}

describe('groupPhotosByPlan', () => {
  it('leads with the plan that has the newest photo and keeps photos newest first', () => {
    const newestFirstPhotos = [
      buildScrapbookPhoto('b1', BOWLING),
      buildScrapbookPhoto('s1', SKATING),
      buildScrapbookPhoto('b2', BOWLING),
    ];
    const groups = groupPhotosByPlan(newestFirstPhotos);
    expect(groups.map((group) => group.event.id)).toEqual(['bowling', 'skating']);
    expect(groups[0].photos.map((photo) => photo.id)).toEqual(['b1', 'b2']);
  });
});

describe('buildScrapbookPreview', () => {
  const buildPhotos = (count: number) =>
    Array.from({ length: count }, (_, index) => buildScrapbookPhoto(`p${index}`, SKATING));

  it('shows every photo up to the preview limit', () => {
    expect(buildScrapbookPreview(buildPhotos(5))).toMatchObject({ hiddenPhotoCount: 0, hasFeaturedPhoto: true });
    expect(buildScrapbookPreview(buildPhotos(5)).shownPhotos).toHaveLength(5);
  });

  it('swaps the last slot for a “more” tile past the limit', () => {
    const preview = buildScrapbookPreview(buildPhotos(9));
    expect(preview.shownPhotos).toHaveLength(4);
    expect(preview.hiddenPhotoCount).toBe(5);
  });
});

describe('listPhotoZipEntries', () => {
  it('puts each plan’s photos in a dated folder', () => {
    const groups = groupPhotosByPlan([buildScrapbookPhoto('s1', SKATING), buildScrapbookPhoto('s2', SKATING)]);
    expect(listPhotoZipEntries(groups).map((entry) => entry.entryName)).toEqual([
      '2026-12-20-skating-at-town-square/01.jpg',
      '2026-12-20-skating-at-town-square/02.jpg',
    ]);
  });
});

describe('listPhotoPlanSuggestions', () => {
  it('leads with hangouts that already started, latest first, then upcoming ones soonest first', () => {
    const plans = [
      { id: 'later', startDate: '2026-12-30' },
      { id: 'last-week', startDate: '2026-12-14' },
      { id: 'yesterday', startDate: '2026-12-20' },
      { id: 'tomorrow', startDate: '2026-12-22' },
    ];
    expect(listPhotoPlanSuggestions(plans, '2026-12-21').map((plan) => plan.id)).toEqual([
      'yesterday',
      'last-week',
      'tomorrow',
      'later',
    ]);
  });
});

describe('countPhotosByPlan', () => {
  it('counts photos per plan', () => {
    const photoCounts = countPhotosByPlan([
      buildScrapbookPhoto('s1', SKATING),
      buildScrapbookPhoto('s2', SKATING),
      buildScrapbookPhoto('b1', BOWLING),
    ]);
    expect(photoCounts.get('skating')).toBe(2);
    expect(photoCounts.get('bowling')).toBe(1);
  });
});

describe('buildPhotoPlanOptions', () => {
  it('labels each suggested plan with its dates and photo count', () => {
    const photoPlanOptions = buildPhotoPlanOptions(
      [SKATING, BOWLING],
      [buildScrapbookPhoto('a', SKATING), buildScrapbookPhoto('b', SKATING)],
      '2026-12-21',
    );

    expect(photoPlanOptions).toEqual([
      { id: 'skating', title: 'Skating at Town Square!', datesLabel: 'Sun, Dec 20', photoCount: 2 },
      { id: 'bowling', title: 'Bowling night', datesLabel: 'Wed, Dec 23', photoCount: 0 },
    ]);
  });
});
