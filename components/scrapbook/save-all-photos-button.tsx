'use client';

import { Download, Loader2Icon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useSaveAllPhotos } from '@/hooks/use-save-all-photos';
import type { PhotoZipEntry } from '@/lib/scrapbook';

export function SaveAllPhotosButton({ photoZipEntries }: { photoZipEntries: PhotoZipEntry[] }) {
  const { isSaving, saveAllPhotos } = useSaveAllPhotos(photoZipEntries);

  return (
    <Button variant="outline" size="lg" disabled={isSaving} onClick={saveAllPhotos} className="shrink-0 text-label">
      {isSaving ? <Loader2Icon className="animate-spin" /> : <Download strokeWidth={1.8} />}
      {isSaving ? 'Saving…' : 'Save all'}
    </Button>
  );
}
