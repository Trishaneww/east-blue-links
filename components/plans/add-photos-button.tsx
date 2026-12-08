'use client';

import { AddPhotosLabel } from '@/components/photos/add-photos-label';
import { PhotoFileInput } from '@/components/photos/photo-file-input';
import { Button } from '@/components/ui/button';
import { usePhotoUpload } from '@/hooks/use-photo-upload';

export function AddPhotosButton({ eventId }: { eventId: string }) {
  const { fileInputRef, isUploading, choosePhotos, uploadChosenPhotos } = usePhotoUpload();

  return (
    <>
      <Button variant="outline" size="lg" disabled={isUploading} onClick={() => choosePhotos(eventId)} className="text-label">
        <AddPhotosLabel isUploading={isUploading} />
      </Button>
      <PhotoFileInput ref={fileInputRef} onChange={uploadChosenPhotos} />
    </>
  );
}
