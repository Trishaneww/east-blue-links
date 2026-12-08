import { PhotoPlanSuggestions } from '@/components/scrapbook/photo-plan-suggestions';
import { SaveAllPhotosButton } from '@/components/scrapbook/save-all-photos-button';
import { ScrapbookEmptyState } from '@/components/scrapbook/scrapbook-empty-state';
import { ScrapbookGroupSection } from '@/components/scrapbook/scrapbook-group-section';
import { buildCrewMembersById, listCrewMembers } from '@/lib/crew';
import { requireCurrentFriend } from '@/lib/current-friend';
import { listVisibleEvents } from '@/lib/events';
import { formatQuantity } from '@/lib/formatters';
import { listScrapbookPhotos } from '@/lib/photos';
import {
  countPhotosByPlan,
  groupPhotosByPlan,
  listPhotoPlanSuggestions,
  listPhotoZipEntries,
} from '@/lib/scrapbook';
import { getTodayIsoDate } from '@/lib/today';

export default async function ScrapbookPage() {
  const friend = await requireCurrentFriend();
  const [scrapbookPhotos, crewMembers, visibleEvents] = await Promise.all([
    listScrapbookPhotos(friend.id),
    listCrewMembers(),
    listVisibleEvents(friend.id),
  ]);
  const scrapbookGroups = groupPhotosByPlan(scrapbookPhotos);
  const crewMembersById = buildCrewMembersById(crewMembers);

  return (
    <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-x-8">
      <div className="flex items-start justify-between gap-3 lg:col-span-2 lg:mt-12">
        <h1 className="text-page-title text-ink lg:text-display">
          Scrapbook.{' '}
          <span className="text-headline-grey">
            {scrapbookPhotos.length === 0
              ? 'Photos from your plans land here.'
              : `${formatQuantity(scrapbookPhotos.length, 'photo')} from ${formatQuantity(scrapbookGroups.length, 'hangout')}.`}
          </span>
        </h1>
        {scrapbookPhotos.length > 0 && (
          <SaveAllPhotosButton photoZipEntries={listPhotoZipEntries(scrapbookGroups)} />
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-6">
        {scrapbookGroups.length === 0 ? (
          <ScrapbookEmptyState />
        ) : (
          scrapbookGroups.map((scrapbookGroup) => (
            <ScrapbookGroupSection
              key={scrapbookGroup.event.id}
              scrapbookGroup={scrapbookGroup}
              crewMembersById={crewMembersById}
            />
          ))
        )}
      </div>
      <aside className="hidden rounded-xl bg-panel px-6 py-[22px] lg:sticky lg:top-6 lg:block">
        <PhotoPlanSuggestions
          suggestedPlans={listPhotoPlanSuggestions(visibleEvents, getTodayIsoDate())}
          photoCountByEventId={countPhotosByPlan(scrapbookPhotos)}
        />
      </aside>
    </div>
  );
}
