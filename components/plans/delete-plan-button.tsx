'use client';

import { Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { EVENT_TYPE_LABELS, type EventType } from '@/constants/events';
import { usePlanDeletion } from '@/hooks/use-plan-deletion';

interface DeletePlanButtonProps {
  eventId: string;
  title: string;
  type: EventType;
}

export function DeletePlanButton({
  eventId,
  title,
  type,
}: DeletePlanButtonProps) {
  const { isPending, deletePlan } = usePlanDeletion();
  const label = `Delete ${EVENT_TYPE_LABELS[type].toLowerCase()}`;

  return (
    <Button
      variant="outline"
      aria-label={label}
      title={`${label}. Anyone can bring it back from Activity.`}
      disabled={isPending}
      onClick={() => deletePlan(eventId, title)}
      className="size-10 rounded-full bg-background text-destructive hover:bg-destructive/5 hover:text-destructive"
    >
      <Trash2 className="size-4" strokeWidth={1.8} />
    </Button>
  );
}
