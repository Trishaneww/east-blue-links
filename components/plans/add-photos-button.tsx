'use client';

import { Camera, Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { usePhotoUpload } from '@/hooks/use-photo-upload';

export function AddPhotosButton({ eventId }: { eventId: string }) {
  const { fileInputRef, isUploading, choosePhotos, uploadChosenPhotos } = usePhotoUpload(eventId);

  return (
    <>
      <Button variant="outline" size="lg" disabled={isUploading} onClick={choosePhotos} className="text-label">
        {isUploading ? <Loader2Icon className="animate-spin" /> : <Camera strokeWidth={1.8} />}
        {isUploading ? 'Adding…' : 'Add photos'}
      </Button>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={uploadChosenPhotos}
      />
    </>
  );
}
