import Link from 'next/link';

import { PhotoTile } from '@/components/photos/photo-tile';
import type { CrewMember } from '@/lib/crew';
import { formatQuantity, formatWeekdayDateRange } from '@/lib/formatters';
import { buildScrapbookPreview, type ScrapbookGroup } from '@/lib/scrapbook';
import { cn } from '@/lib/utils';

interface ScrapbookGroupSectionProps {
  scrapbookGroup: ScrapbookGroup;
  currentFriendId: string;
  crewMembersById: Map<string, CrewMember>;
}

export function ScrapbookGroupSection({ scrapbookGroup, currentFriendId, crewMembersById }: ScrapbookGroupSectionProps) {
  const { event, photos } = scrapbookGroup;
  const { shownPhotos, hiddenPhotoCount, hasFeaturedPhoto } = buildScrapbookPreview(photos);

  return (
    <section>
      <Link href={`/plans/${event.id}`} className="text-body font-medium text-ink hover:text-brand">
        {event.title}
      </Link>
      <p className="mt-0.5 text-caption text-ink-muted tabular-nums">
        {formatWeekdayDateRange(event.startDate, event.endDate)} · {formatQuantity(photos.length, 'photo')}
      </p>
      <div className="mt-2.5 grid auto-rows-[100px] grid-cols-3 gap-1.5 sm:auto-rows-[150px] lg:grid-cols-4 lg:auto-rows-[140px]">
        {shownPhotos.map((photo, photoIndex) => {
          const isFeatured = hasFeaturedPhoto && photoIndex === 0;
          return (
            <PhotoTile
              key={photo.id}
              photo={photo}
              currentFriendId={currentFriendId}
              crewMembersById={crewMembersById}
              sizes={isFeatured ? '(min-width: 1024px) 380px, 66vw' : '(min-width: 1024px) 190px, 33vw'}
              className={cn(isFeatured && 'col-span-2 row-span-2')}
            />
          );
        })}
        {hiddenPhotoCount > 0 && (
          <Link
            href={`/plans/${event.id}`}
            className="flex items-center justify-center rounded-xl border border-border bg-panel text-body font-medium text-ink-secondary tabular-nums hover:bg-background"
          >
            +{hiddenPhotoCount} more
          </Link>
        )}
      </div>
    </section>
  );
}
