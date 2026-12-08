import { ImageIcon } from 'lucide-react';
import Link from 'next/link';

import { AddPhotosPicker } from '@/components/scrapbook/add-photos-picker';
import { Button } from '@/components/ui/button';
import { SCRAPBOOK_PLACEHOLDER_TILES } from '@/constants/photos';
import type { PhotoPlanOption } from '@/lib/scrapbook';
import { cn } from '@/lib/utils';

const PHONE_PLACEHOLDER_TILE_COUNT = 3;

export function ScrapbookEmptyState({ photoPlanOptions }: { photoPlanOptions: PhotoPlanOption[] }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-background">
      <div aria-hidden className="grid auto-rows-[72px] grid-cols-3 gap-1.5 p-2 sm:auto-rows-[110px] lg:grid-cols-4">
        {SCRAPBOOK_PLACEHOLDER_TILES.map((tile, tileIndex) => (
          <div
            key={tile.backgroundColor}
            style={tile}
            className={cn(
              'flex items-center justify-center rounded-xl opacity-70',
              tileIndex === 0 && 'col-span-2 row-span-2',
              tileIndex >= PHONE_PLACEHOLDER_TILE_COUNT && 'hidden lg:flex',
            )}
          >
            <ImageIcon className="size-6" strokeWidth={1.5} />
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-4 border-t border-divider px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-subtitle text-ink">No photos yet</p>
          <p className="mt-1 max-w-md text-label leading-normal text-ink-muted">
            Add photos to any plan. Everything the crew adds lands here, grouped by hangout.
          </p>
        </div>
        {photoPlanOptions.length > 0 ? (
          <AddPhotosPicker photoPlanOptions={photoPlanOptions} />
        ) : (
          <Button asChild variant="outline" size="lg" className="shrink-0 text-label">
            <Link href="/">Open the calendar</Link>
          </Button>
        )}
      </div>
    </section>
  );
}
