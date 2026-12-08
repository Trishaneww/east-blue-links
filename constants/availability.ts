import { Check } from 'lucide-react';
import type { ComponentType } from 'react';

import { BoatLeavingIcon } from '@/components/boat-icons';

export const AVAILABILITY_STATUSES = ['free', 'busy', 'away'] as const;
export type AvailabilityStatus = (typeof AVAILABILITY_STATUSES)[number];

export const AVAILABILITY_LABELS: Record<AvailabilityStatus, string> = {
  free: 'Free',
  busy: 'Busy',
  away: 'Away',
};

export const AVAILABILITY_ICONS: Record<
  AvailabilityStatus,
  ComponentType<{ className?: string; strokeWidth?: number }> | null
> = {
  free: Check,
  busy: null,
  away: BoatLeavingIcon,
};

export const AVAILABILITY_CELL_CLASS_NAMES: Record<AvailabilityStatus, string> = {
  free: 'bg-brand text-white',
  busy: 'bg-busy text-ink-muted',
  away: 'border border-dashed border-taken-border bg-background text-ink-muted',
};
