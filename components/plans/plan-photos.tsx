import { ImageIcon } from 'lucide-react';

import { PhotoTile } from '@/components/photos/photo-tile';
import { AddPhotosButton } from '@/components/plans/add-photos-button';
import type { CrewMember } from '@/lib/crew';
import type { Photo } from '@/lib/photos';

interface PlanPhotosProps {
  eventId: string;
  currentFriendId: string;
  planPhotos: Photo[];
  crewMembersById: Map<string, CrewMember>;
}

export function PlanPhotos({ eventId, currentFriendId, planPhotos, crewMembersById }: PlanPhotosProps) {
  return (
    <section className="rounded-xl border border-border bg-background p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-body font-medium tracking-normal text-ink">Photos</h2>
        <AddPhotosButton eventId={eventId} />
      </div>
      {planPhotos.length === 0 ? (
        <div className="mt-3 flex flex-col items-center gap-2 rounded-lg border border-dashed border-control-off bg-panel px-6 py-5 text-center">
          <ImageIcon className="size-[22px] text-ink-muted" strokeWidth={1.5} />
          <p className="text-label leading-normal text-ink-muted">
            No photos yet. Anything you add shows up here and in the Scrapbook.
          </p>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {planPhotos.map((photo) => (
            <PhotoTile
              key={photo.id}
              photo={photo}
              currentFriendId={currentFriendId}
              crewMembersById={crewMembersById}
              sizes="(min-width: 1024px) 200px, 33vw"
              className="aspect-square"
            />
          ))}
        </div>
      )}
    </section>
  );
}
