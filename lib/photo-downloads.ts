import { zipSync } from 'fflate';

import type { PhotoZipEntry } from '@/lib/scrapbook';

export async function buildScrapbookZip(photoZipEntries: PhotoZipEntry[]) {
  const zipFiles = Object.fromEntries(
    await Promise.all(
      photoZipEntries.map(async ({ url, entryName }) => [entryName, await fetchPhotoBytes(url)] as const),
    ),
  );
  // Photos are already compressed JPEGs, so storing them as-is keeps the zip fast to build.
  return new Blob([zipSync(zipFiles, { level: 0 })], { type: 'application/zip' });
}

export function downloadFile(file: Blob, fileName: string) {
  const objectUrl = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(objectUrl);
}

async function fetchPhotoBytes(photoUrl: string) {
  const response = await fetch(photoUrl);
  if (!response.ok) throw new Error('Photo download failed');
  return new Uint8Array(await response.arrayBuffer());
}
