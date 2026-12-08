import {
  PHOTO_PLAN_SUGGESTION_COUNT,
  SCRAPBOOK_FEATURED_PHOTO_MIN_COUNT,
  SCRAPBOOK_PREVIEW_COUNT,
} from '@/constants/photos';
import { formatWeekdayDateRange } from '@/lib/formatters';
import type { ScrapbookPhoto } from '@/lib/photos';

export interface ScrapbookGroup {
  event: ScrapbookPhoto['event'];
  photos: ScrapbookPhoto[];
}

/** Groups photos by plan. Photos arrive newest first, so the plan with the latest photo leads and each plan keeps that order. */
export function groupPhotosByPlan(scrapbookPhotos: ScrapbookPhoto[]) {
  const groupsByEventId = new Map<string, ScrapbookGroup>();
  for (const photo of scrapbookPhotos) {
    const group = groupsByEventId.get(photo.event.id);
    if (group) group.photos.push(photo);
    else groupsByEventId.set(photo.event.id, { event: photo.event, photos: [photo] });
  }
  return [...groupsByEventId.values()];
}

/** Picks the photos a Scrapbook group shows. Past the preview limit, the last slot becomes a "+N more" tile instead. */
export function buildScrapbookPreview(groupPhotos: ScrapbookPhoto[]) {
  const shownPhotos =
    groupPhotos.length <= SCRAPBOOK_PREVIEW_COUNT ? groupPhotos : groupPhotos.slice(0, SCRAPBOOK_PREVIEW_COUNT - 1);
  return {
    shownPhotos,
    hiddenPhotoCount: groupPhotos.length - shownPhotos.length,
    hasFeaturedPhoto: shownPhotos.length >= SCRAPBOOK_FEATURED_PHOTO_MIN_COUNT,
  };
}

export interface PhotoZipEntry {
  url: string;
  entryName: string;
}

/** Names each photo inside the Save all zip by plan, so the download unpacks into one folder per hangout. */
export function listPhotoZipEntries(scrapbookGroups: ScrapbookGroup[]): PhotoZipEntry[] {
  return scrapbookGroups.flatMap(({ event, photos }) => {
    const folderName = buildPlanFolderName(event.title, event.startDate);
    return photos.map((photo, photoIndex) => ({
      url: photo.url,
      entryName: `${folderName}/${String(photoIndex + 1).padStart(2, '0')}.jpg`,
    }));
  });
}

function buildPlanFolderName(title: string, startDate: string) {
  const titleSlug = title
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${startDate}-${titleSlug || 'plan'}`;
}

interface PlanDates {
  startDate: string;
}

interface SuggestablePlan extends PlanDates {
  id: string;
  title: string;
  endDate: string;
}

export interface PhotoPlanOption {
  id: string;
  title: string;
  datesLabel: string;
  photoCount: number;
}

export function buildPhotoPlanOptions(
  plans: SuggestablePlan[],
  scrapbookPhotos: ScrapbookPhoto[],
  todayIsoDate: string,
): PhotoPlanOption[] {
  const suggestedPlans = listPhotoPlanSuggestions(plans, todayIsoDate);
  const photoCountByEventId = countPhotosByPlan(scrapbookPhotos);
  return suggestedPlans.map((plan) => ({
    id: plan.id,
    title: plan.title,
    datesLabel: formatWeekdayDateRange(plan.startDate, plan.endDate),
    photoCount: photoCountByEventId.get(plan.id) ?? 0,
  }));
}

/** Lists the plans most likely to have photos: hangouts that already started, latest first, then upcoming ones soonest first. */
export function listPhotoPlanSuggestions<TPlan extends PlanDates>(plans: TPlan[], todayIsoDate: string) {
  const startedPlans = plans
    .filter((plan) => plan.startDate <= todayIsoDate)
    .sort((first, second) => second.startDate.localeCompare(first.startDate));
  const upcomingPlans = plans
    .filter((plan) => plan.startDate > todayIsoDate)
    .sort((first, second) => first.startDate.localeCompare(second.startDate));
  return [...startedPlans, ...upcomingPlans].slice(0, PHOTO_PLAN_SUGGESTION_COUNT);
}

export function countPhotosByPlan(scrapbookPhotos: ScrapbookPhoto[]) {
  const photoCountByEventId = new Map<string, number>();
  for (const photo of scrapbookPhotos) {
    photoCountByEventId.set(photo.eventId, (photoCountByEventId.get(photo.eventId) ?? 0) + 1);
  }
  return photoCountByEventId;
}
