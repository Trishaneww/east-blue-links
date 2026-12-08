'use client';

import { useTransition } from 'react';
import { toast } from 'sonner';

import { deletePhoto as deletePhotoForEveryone } from '@/actions/photos';

export function usePhotoDeletion() {
  const [isDeleting, startTransition] = useTransition();

  function deletePhoto(photoId: string) {
    startTransition(async () => {
      try {
        await deletePhotoForEveryone(photoId);
        toast('Deleted the photo');
      } catch {
        toast.error("Couldn't delete that photo. Try again.");
      }
    });
  }

  return { isDeleting, deletePhoto };
}
