import { Lock, Users, type LucideIcon } from 'lucide-react';

export const EVENT_TYPES = ['link', 'trip'] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export const EVENT_VISIBILITIES = ['everyone', 'invited'] as const;
export type EventVisibility = (typeof EVENT_VISIBILITIES)[number];

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  link: 'Link',
  trip: 'Trip',
};

export const EVENT_VISIBILITY_OPTIONS: {
  value: EventVisibility;
  label: string;
  icon: LucideIcon;
}[] = [
  { value: 'everyone', label: 'Everyone', icon: Users },
  { value: 'invited', label: 'Only invited', icon: Lock },
];

export const EVENT_TITLE_MAX_LENGTH = 80;
export const EVENT_LOCATION_MAX_LENGTH = 120;
export const EVENT_NOTES_MAX_LENGTH = 2000;
export const DEFAULT_START_TIME = '19:00';
export const TIME_OPTION_STEP_MINUTES = 15;
export const NO_END_TIME_VALUE = 'none';
