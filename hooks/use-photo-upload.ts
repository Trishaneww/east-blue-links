'use client';

import { useRef, useTransition, type ChangeEvent } from 'react';
import { toast } from 'sonner';

import { addPhotos } from '@/actions/photos';
import { MAX_PHOTOS_PER_UPLOAD } from '@/constants/photos';
import { formatQuantity } from '@/lib/formatters';
import { uploadPhoto } from '@/lib/photo-uploads';

export function usePhotoUpload() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chosenEventIdRef = useRef<string | null>(null);
  const [isUploading, startTransition] = useTransition();

  function choosePhotos(eventId: string) {
    chosenEventIdRef.current = eventId;
    fileInputRef.current?.click();
  }

  function uploadChosenPhotos(event: ChangeEvent<HTMLInputElement>) {
    const photoFiles = [...(event.target.files ?? [])];
    const eventId = chosenEventIdRef.current;
    event.target.value = '';
    if (photoFiles.length === 0 || !eventId) return;
    if (photoFiles.length > MAX_PHOTOS_PER_UPLOAD) {
      toast.error(`Pick up to ${MAX_PHOTOS_PER_UPLOAD} photos at a time.`);
      return;
    }

    startTransition(async () => {
      const uploadResults = await Promise.allSettled(
        photoFiles.map((photoFile) => uploadPhoto(eventId, photoFile)),
      );
      const uploadedPhotos = uploadResults.flatMap((uploadResult) =>
        uploadResult.status === 'fulfilled' ? [uploadResult.value] : [],
      );
      const failedPhotoCount = photoFiles.length - uploadedPhotos.length;

      if (uploadedPhotos.length > 0) {
        try {
          await addPhotos(eventId, uploadedPhotos);
          toast.success(`Added ${formatQuantity(uploadedPhotos.length, 'photo')}`);
        } catch {
          toast.error("Couldn't save those photos. Try again.");
          return;
        }
      }
      if (failedPhotoCount > 0) {
        toast.error(`Couldn't upload ${formatQuantity(failedPhotoCount, 'photo')}. Try again.`);
      }
    });
  }

  return { fileInputRef, isUploading, choosePhotos, uploadChosenPhotos };
}
