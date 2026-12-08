import Link from 'next/link';

import { RsvpButtons } from '@/components/plans/rsvp-buttons';
import { formatCrewMemberName, type CrewMember } from '@/lib/crew';
import { formatEventWhen } from '@/lib/event-schedule';
import type { CalendarEvent } from '@/lib/events';

interface WaitingOnYouProps {
  waitingEvents: CalendarEvent[];
  crewMembersById: Map<string, CrewMember>;
}

export function WaitingOnYou({
  waitingEvents,
  crewMembersById,
}: WaitingOnYouProps) {
  const [nextEvent, ...laterEvents] = waitingEvents;

  return (
    <section>
      <h2 className="text-subtitle font-medium tracking-normal text-ink">
        Waiting on you
      </h2>
      {nextEvent ? (
        <>
          <p className="mt-2.5 text-body leading-normal text-ink-secondary">
            <span className="font-medium text-ink">{nextEvent.title}</span>{' '}
            {formatEventWhen(nextEvent)}.{' '}
            {formatCrewMemberName(crewMembersById, nextEvent.createdBy)} added
            it.
          </p>
          <div className="mt-3">
            <RsvpButtons
              key={nextEvent.id}
              eventId={nextEvent.id}
              savedStatus={null}
              size="compact"
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-sm">
            <Link
              href={`/plans/${nextEvent.id}`}
              className="font-medium text-brand hover:text-brand-text"
            >
              See plan
            </Link>
            {laterEvents.length > 0 && (
              <span className="text-ink-muted">
                {laterEvents.length} more after this
              </span>
            )}
          </div>
        </>
      ) : (
        <p className="mt-2.5 text-sm text-ink-muted">
          You’ve answered every plan.
        </p>
      )}
    </section>
  );
}
