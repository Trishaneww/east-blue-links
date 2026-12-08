'use client';

import { useTransition } from 'react';
import { toast } from 'sonner';

import { SCRAPBOOK_ZIP_FILE_NAME } from '@/constants/photos';
import { buildScrapbookZip, downloadFile } from '@/lib/photo-downloads';
import type { PhotoZipEntry } from '@/lib/scrapbook';

export function useSaveAllPhotos(photoZipEntries: PhotoZipEntry[]) {
  const [isSaving, startTransition] = useTransition();

  function saveAllPhotos() {
    startTransition(async () => {
      try {
        downloadFile(await buildScrapbookZip(photoZipEntries), SCRAPBOOK_ZIP_FILE_NAME);
      } catch {
        toast.error("Couldn't save the photos. Try again.");
      }
    });
  }

  return { isSaving, saveAllPhotos };
}
