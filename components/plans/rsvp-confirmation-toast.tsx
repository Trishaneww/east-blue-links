'use client';

import type { RsvpStatus } from '@/constants/rsvps';
import { useRsvpConfirmationToast } from '@/hooks/use-rsvp-confirmation-toast';

export function RsvpConfirmationToast({ answeredStatus }: { answeredStatus: RsvpStatus | null }) {
  useRsvpConfirmationToast(answeredStatus);
  return null;
}
