'use client';

import { RotateCcw } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { usePlanDeletion } from '@/hooks/use-plan-deletion';

interface RestoreButtonProps {
  eventId: string;
  title: string;
}

export function RestoreButton({ eventId, title }: RestoreButtonProps) {
  const { isPending, restorePlan } = usePlanDeletion();

  return (
    <Button
      variant="outline"
      size="sm"
      disabled={isPending}
      onClick={() => restorePlan(eventId, title)}
      className="h-8 px-3.5 text-caption shadow-hairline"
    >
      <RotateCcw className="size-3.5" strokeWidth={1.8} />
      Restore
    </Button>
  );
}
