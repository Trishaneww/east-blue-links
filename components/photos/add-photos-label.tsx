import { Camera, Loader2Icon } from 'lucide-react';

export function AddPhotosLabel({ isUploading }: { isUploading: boolean }) {
  return (
    <>
      {isUploading ? <Loader2Icon className="animate-spin" /> : <Camera strokeWidth={1.8} />}
      {isUploading ? 'Adding…' : 'Add photos'}
    </>
  );
}
