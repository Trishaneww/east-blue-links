'use client';

import { useOptimistic, useTransition } from 'react';
import { toast } from 'sonner';

import { setRsvp } from '@/actions/rsvps';
import type { RsvpStatus } from '@/constants/rsvps';

export function useRsvp(eventId: string, savedStatus: RsvpStatus | null) {
  const [status, setOptimisticStatus] = useOptimistic(savedStatus);
  const [, startTransition] = useTransition();

  function answer(nextStatus: RsvpStatus) {
    if (nextStatus === status) return;
    startTransition(async () => {
      setOptimisticStatus(nextStatus);
      try {
        await setRsvp(eventId, nextStatus);
      } catch {
        toast.error("Couldn't save your answer. Try again.");
      }
    });
  }

  return { status, answer };
}
