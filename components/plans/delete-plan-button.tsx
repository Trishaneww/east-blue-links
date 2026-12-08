'use client';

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

  return (
    <div>
      <Button
        variant="outline"
        disabled={isPending}
        onClick={() => deletePlan(eventId, title)}
        className="h-[46px] w-full border-danger-border text-sm text-destructive hover:bg-destructive/5 hover:text-destructive"
      >
        Delete {EVENT_TYPE_LABELS[type].toLowerCase()}
      </Button>
      <p className="mt-2.5 text-center text-caption text-ink-muted">
        Anyone can bring it back from Activity.
      </p>
    </div>
  );
}
