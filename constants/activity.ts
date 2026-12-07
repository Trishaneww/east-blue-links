export const ACTIVITY_ACTIONS = [
  'created',
  'edited',
  'deleted',
  'restored',
  'rsvp',
  'photo',
  'avatar',
] as const;
export type ActivityAction = (typeof ACTIVITY_ACTIONS)[number];
export type ActivityFilter = 'all' | 'plans' | 'rsvps' | 'deleted';

export const ACTIVITY_FILTERS: {
  value: ActivityFilter;
  label: string;
  actions: ActivityAction[] | null;
}[] = [
  { value: 'all', label: 'All', actions: null },
  {
    value: 'plans',
    label: 'Plans',
    actions: ['created', 'edited', 'deleted', 'restored'],
  },
  { value: 'rsvps', label: 'RSVPs', actions: ['rsvp'] },
  { value: 'deleted', label: 'Deleted', actions: ['deleted'] },
];

export const ACTIVITY_PANEL_LIMIT = 4;
export const ACTIVITY_FEED_LIMIT = 100;

export const RSVP_STATUSES = ['in', 'maybe', 'cant'] as const;
export type RsvpStatus = (typeof RSVP_STATUSES)[number];

export const RSVP_STATUS_PHRASES: Record<RsvpStatus, string> = {
  in: 'is in for',
  maybe: 'is a maybe for',
  cant: "can't make",
};
