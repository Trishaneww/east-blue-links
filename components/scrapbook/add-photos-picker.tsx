'use client';

import { AddPhotosLabel } from '@/components/photos/add-photos-label';
import { PhotoFileInput } from '@/components/photos/photo-file-input';
import { PhotoPlanSummary } from '@/components/scrapbook/photo-plan-summary';
import { Button } from '@/components/ui/button';
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { usePhotoUpload } from '@/hooks/use-photo-upload';
import type { PhotoPlanOption } from '@/lib/scrapbook';

export function AddPhotosPicker({ photoPlanOptions }: { photoPlanOptions: PhotoPlanOption[] }) {
  const { fileInputRef, isUploading, choosePhotos, uploadChosenPhotos } = usePhotoUpload();

  return (
    <>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="lg" disabled={isUploading} className="shrink-0 text-label">
            <AddPhotosLabel isUploading={isUploading} />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-72 gap-1 p-2">
          <p className="px-2 pt-1 pb-1.5 text-label text-ink-muted">Add photos to</p>
          {photoPlanOptions.map((photoPlanOption) => (
            <PopoverClose key={photoPlanOption.id} asChild>
              <Button
                variant="ghost"
                onClick={() => choosePhotos(photoPlanOption.id)}
                className="group h-auto w-full justify-start rounded-lg px-2 py-2 text-left font-normal whitespace-normal hover:bg-panel"
              >
                <PhotoPlanSummary photoPlanOption={photoPlanOption} />
              </Button>
            </PopoverClose>
          ))}
        </PopoverContent>
      </Popover>
      <PhotoFileInput ref={fileInputRef} onChange={uploadChosenPhotos} />
    </>
  );
}
