import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { z } from 'zod';

import { confirmEmailRsvp } from '@/actions/rsvps';
import { AskForYourLink } from '@/components/ask-for-your-link';
import { RsvpConfirmation } from '@/components/rsvp/rsvp-confirmation';
import { buildCrewMembersById, listCrewMembers } from '@/lib/crew';
import { findVisibleEvent } from '@/lib/events';
import { findFriendByToken } from '@/lib/friends';
import { personalTokenSchema, rsvpStatusParamSchema } from '@/lib/validation';

export const instant = false;
export const metadata: Metadata = {
  referrer: 'no-referrer',
};

/**
 * Shows the answer picked in an email, waiting for a tap on Confirm. Opening the link changes nothing,
 * because email security scanners open every link in a message to check it.
 */
export default async function ConfirmRsvpPage({
  params,
  searchParams,
}: PageProps<'/rsvp/[eventId]/[status]'>) {
  const { eventId, status } = await params;
  const parsedToken = personalTokenSchema.safeParse((await searchParams).token);
  const friend = parsedToken.success ? findFriendByToken(parsedToken.data) : undefined;
  if (!parsedToken.success || !friend) return <AskForYourLink />;

  const isEventId = z.uuid().safeParse(eventId).success;
  const event = isEventId ? await findVisibleEvent(friend.id, eventId) : null;
  if (!event) notFound();

  const crewMembers = await listCrewMembers();
  return (
    <RsvpConfirmation
      event={event}
      crewMembersById={buildCrewMembersById(crewMembers)}
      pickedStatus={rsvpStatusParamSchema.parse(status)}
      confirmRsvp={confirmEmailRsvp.bind(null, parsedToken.data, event.id)}
    />
  );
}
