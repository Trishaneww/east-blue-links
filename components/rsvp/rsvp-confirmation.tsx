import { CalendarDays, Clock, MapPin } from 'lucide-react';

import { FriendAvatar } from '@/components/friend-avatar';
import { FriendAvatarStack } from '@/components/friend-avatar-stack';
import { RsvpChoice } from '@/components/rsvp/rsvp-choice';
import { SubmitButton } from '@/components/submit-button';
import { WelcomeScreen } from '@/components/welcome-screen';
import type { RsvpStatus } from '@/constants/rsvps';
import { findCrewMemberAvatarId, formatCrewMemberName, type CrewMember } from '@/lib/crew';
import type { CalendarEvent } from '@/lib/events';
import { formatEventDates, formatEventShortTime } from '@/lib/event-schedule';
import { formatRsvpCounts, listGoingFriendIds } from '@/lib/rsvps';

interface RsvpConfirmationProps {
  event: CalendarEvent;
  crewMembersById: Map<string, CrewMember>;
  pickedStatus: RsvpStatus | null;
  confirmRsvp: (formData: FormData) => Promise<void>;
}

export function RsvpConfirmation({
  event,
  crewMembersById,
  pickedStatus,
  confirmRsvp,
}: RsvpConfirmationProps) {
  const creatorName = formatCrewMemberName(crewMembersById, event.createdBy);
  const goingFriendIds = listGoingFriendIds(event);
  const details = [
    { icon: CalendarDays, label: formatEventDates(event) },
    { icon: Clock, label: formatEventShortTime(event) },
    ...(event.location ? [{ icon: MapPin, label: event.location }] : []),
  ];

  return (
    <WelcomeScreen>
      <span className="mt-5 inline-flex items-center gap-2 self-start rounded-full border border-border py-1 pr-3 pl-1 lg:mt-0">
        <FriendAvatar
          friendId={event.createdBy}
          name={creatorName}
          avatarId={findCrewMemberAvatarId(crewMembersById, event.createdBy)}
          hasRing
        />
        <span className="text-label font-medium text-ink-secondary">{creatorName} added this</span>
      </span>
      <h1 className="mt-4 text-headline leading-tight text-ink">
        {event.title}. <span className="text-headline-grey">Are you in?</span>
      </h1>
      <ul className="mt-5 flex flex-col gap-2 text-body text-ink-secondary tabular-nums">
        {details.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-2.5">
            <Icon className="size-4 shrink-0 text-ink-muted" />
            {label}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center gap-2.5 border-t border-divider pt-5">
        <FriendAvatarStack
          friendIds={goingFriendIds}
          crewMembersById={crewMembersById}
          label="Going"
        />
        <p className="text-label text-ink-secondary tabular-nums">{formatRsvpCounts(event)}</p>
      </div>

      <form action={confirmRsvp} className="mt-auto pt-8 lg:mt-0">
        <RsvpChoice pickedStatus={pickedStatus} />
        <SubmitButton size="lg" className="mt-3 w-full">
          Confirm
        </SubmitButton>
      </form>
      <p className="mt-3 text-center text-caption text-ink-muted">
        This also signs you in on this device.
      </p>
    </WelcomeScreen>
  );
}
