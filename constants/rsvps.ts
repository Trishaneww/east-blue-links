export const RSVP_STATUSES = ['in', 'maybe', 'cant'] as const;
export type RsvpStatus = (typeof RSVP_STATUSES)[number];

export const RSVP_BUTTON_LABELS: Record<RsvpStatus, string> = {
  in: 'I’m in',
  maybe: 'Maybe',
  cant: 'Can’t',
};

export const RSVP_CONFIRMATION_MESSAGES: Record<RsvpStatus, string> = {
  in: 'You’re in. See you there.',
  maybe: 'Marked you as a maybe.',
  cant: 'Got it, you can’t make this one.',
};

export const RSVP_GROUPS = ['in', 'maybe', 'cant', 'unanswered'] as const;
export type RsvpGroup = (typeof RSVP_GROUPS)[number];

export const RSVP_GROUP_LABELS: Record<RsvpGroup, string> = {
  in: 'Going',
  maybe: 'Maybe',
  cant: 'Can’t',
  unanswered: 'No answer',
};

export const RSVP_GROUP_LABEL_CLASS_NAMES: Record<RsvpGroup, string> = {
  in: 'text-all-free',
  maybe: 'text-gold-text',
  cant: 'text-ink-muted',
  unanswered: 'text-ink-muted',
};
