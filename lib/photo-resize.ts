import { PHOTO_CONTENT_TYPE, PHOTO_JPEG_QUALITY, PHOTO_MAX_WIDTH } from '@/constants/photos';
import { fitPhotoSize } from '@/lib/photo-size';

/** Shrinks a photo to the max photo width as a JPEG in the browser, so big phone photos upload quickly and keep storage small. */
export async function resizePhoto(photoFile: File) {
  const bitmap = await createImageBitmap(photoFile, { imageOrientation: 'from-image' });
  const { width, height } = fitPhotoSize(bitmap.width, bitmap.height, PHOTO_MAX_WIDTH);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not draw the photo');
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const jpegBlob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, PHOTO_CONTENT_TYPE, PHOTO_JPEG_QUALITY),
  );
  if (!jpegBlob) throw new Error('Could not encode the photo');
  return { jpegBlob, width, height };
}
