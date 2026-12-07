'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

import { deleteEvent, restoreEvent } from '@/actions/events';

export function usePlanDeletion() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function deletePlan(eventId: string, title: string) {
    startTransition(async () => {
      try {
        await deleteEvent(eventId);
        router.replace('/');
        toast(`Deleted ${title}`, {
          action: { label: 'Undo', onClick: () => restorePlan(eventId, title) },
        });
      } catch {
        toast.error("Couldn't delete that plan. Try again.");
      }
    });
  }

  function restorePlan(eventId: string, title: string) {
    startTransition(async () => {
      try {
        await restoreEvent(eventId);
        router.refresh();
        toast.success(`Brought back ${title}`);
      } catch {
        toast.error("Couldn't bring that plan back. Try again.");
      }
    });
  }

  return { isPending, deletePlan, restorePlan };
}
