'use client';

import { Loader2Icon, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { usePhotoDeletion } from '@/hooks/use-photo-deletion';
import { cn } from '@/lib/utils';

interface DeletePhotoButtonProps {
  photoId: string;
  className?: string;
}

export function DeletePhotoButton({ photoId, className }: DeletePhotoButtonProps) {
  const { isDeleting, deletePhoto } = usePhotoDeletion();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label="Delete photo"
          disabled={isDeleting}
          className={cn(
            'rounded-full border-transparent bg-background/90 text-ink-secondary shadow-sm hover:bg-background hover:text-destructive',
            'lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100 lg:data-[state=open]:opacity-100',
            className,
          )}
        >
          {isDeleting ? <Loader2Icon className="size-3.5 animate-spin" /> : <Trash2 className="size-3.5" strokeWidth={1.8} />}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 gap-3 p-4">
        <div>
          <p className="text-body font-medium text-ink">Delete this photo?</p>
          <p className="mt-1 text-label leading-normal text-ink-muted">
            It&apos;s removed from the plan and the Scrapbook for everyone.
          </p>
        </div>
        <div className="flex justify-end gap-2">
          <PopoverClose asChild>
            <Button variant="outline" size="lg" className="text-label">
              Cancel
            </Button>
          </PopoverClose>
          <PopoverClose asChild>
            <Button variant="outline" size="lg" onClick={() => deletePhoto(photoId)} className="text-label text-destructive hover:text-destructive">
              Delete
            </Button>
          </PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  );
}
