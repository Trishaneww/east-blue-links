'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { toast } from 'sonner';

import { RSVP_CONFIRMATION_MESSAGES, type RsvpStatus } from '@/constants/rsvps';

export function useRsvpConfirmationToast(answeredStatus: RsvpStatus | null) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!answeredStatus) return;
    toast.success(RSVP_CONFIRMATION_MESSAGES[answeredStatus]);
    router.replace(pathname, { scroll: false });
  }, [answeredStatus, pathname, router]);
}
