import { Check } from 'lucide-react';
import { getImageProps } from 'next/image';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { AvatarOption } from '@/constants/avatars';
import { formatInitial } from '@/lib/formatters';
import { cn } from '@/lib/utils';

interface AvatarChoiceProps {
  avatar: AvatarOption;
  isPicked: boolean;
  takenByName: string | null;
  onPick: (avatar: AvatarOption) => void;
}

export function AvatarChoice({
  avatar,
  isPicked,
  takenByName,
  onPick,
}: AvatarChoiceProps) {
  const isTaken = takenByName !== null;
  const imageProps = getImageProps({
    src: avatar.imagePath,
    alt: '',
    width: 56,
    height: 56,
  }).props;

  return (
    <button
      type="button"
      disabled={isTaken}
      aria-pressed={isPicked}
      aria-label={
        isTaken
          ? `${avatar.name}, taken by ${takenByName}`
          : `Pick ${avatar.name}`
      }
      onClick={() => onPick(avatar)}
      className="relative flex flex-col items-center gap-1.5 disabled:cursor-not-allowed"
    >
      <Avatar
        className={cn(
          'size-14 after:hidden',
          isPicked &&
            'ring-3 ring-brand ring-offset-0 shadow-[0_0_0_6px_var(--color-brand-soft)]',
          isTaken &&
            'border border-dashed border-taken-border opacity-60 grayscale',
        )}
      >
        <AvatarImage {...imageProps} />
        <AvatarFallback
          className="text-title font-medium text-ink"
          style={{ backgroundColor: isTaken ? undefined : avatar.tint }}
        >
          {formatInitial(avatar.name)}
        </AvatarFallback>
      </Avatar>
      {isPicked && (
        <span className="absolute top-[38px] right-0.5 flex size-[22px] items-center justify-center rounded-full border-2 border-white bg-brand text-white">
          <Check className="size-3" strokeWidth={3} />
        </span>
      )}
      <span
        className={cn(
          'text-label font-medium',
          isPicked ? 'text-brand' : 'text-ink',
          isTaken && 'text-taken line-through',
        )}
      >
        {avatar.name}
      </span>
      {isTaken && (
        <span className="-mt-1 text-[11px] text-ink-muted">
          Taken by {takenByName}
        </span>
      )}
    </button>
  );
}
