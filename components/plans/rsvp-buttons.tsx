'use client';

import { Check } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  RSVP_BUTTON_LABELS,
  RSVP_STATUSES,
  type RsvpStatus,
} from '@/constants/rsvps';
import { useRsvp } from '@/hooks/use-rsvp';
import { cn } from '@/lib/utils';

interface RsvpButtonsProps {
  eventId: string;
  savedStatus: RsvpStatus | null;
  size: 'large' | 'compact';
}

export function RsvpButtons({ eventId, savedStatus, size }: RsvpButtonsProps) {
  const { status, answer } = useRsvp(eventId, savedStatus);

  return (
    <div
      role="group"
      aria-label="Are you in?"
      className="grid grid-cols-3 gap-2"
    >
      {RSVP_STATUSES.map((rsvpStatus) => {
        const isSelected = rsvpStatus === status;
        return (
          <Button
            key={rsvpStatus}
            type="button"
            variant={isSelected ? 'default' : 'outline'}
            aria-pressed={isSelected}
            onClick={() => answer(rsvpStatus)}
            className={cn(
              'w-full text-sm',
              size === 'large' ? 'h-11' : 'h-[34px] text-[13px]',
              !isSelected && 'border-divider',
            )}
          >
            {isSelected && <Check className="size-4" strokeWidth={2} />}
            {RSVP_BUTTON_LABELS[rsvpStatus]}
          </Button>
        );
      })}
    </div>
  );
}
