import Link from 'next/link';

import { formatCrewMemberName, type CrewMember } from '@/lib/crew';
import {
  findTripTheme,
  formatEventDates,
  formatEventDayCount,
} from '@/lib/event-schedule';
import type { CalendarEvent } from '@/lib/events';

interface TripCardProps {
  trip: CalendarEvent;
  crewMembersById: Map<string, CrewMember>;
}

export function TripCard({ trip, crewMembersById }: TripCardProps) {
  const theme = findTripTheme(trip);

  return (
    <Link
      href={`/plans/${trip.id}`}
      className="block rounded-xl border border-border bg-panel p-[18px] hover:border-brand-faded"
    >
      <p
        className="text-[11px] font-medium"
        style={{ color: theme?.pillIconColor }}
      >
        The trip · {formatEventDayCount(trip)}
      </p>
      <p
        className="mt-1.5 text-title text-ink"
        style={{ color: theme?.textColor }}
      >
        {trip.title}
      </p>
      <p className="mt-0.5 text-label text-ink-secondary">
        {formatEventDates(trip)} · added by{' '}
        {formatCrewMemberName(crewMembersById, trip.createdBy)}
      </p>
      <p
        className="mt-3.5 text-label font-medium"
        style={{ color: theme?.textColor }}
      >
        Open the trip →
      </p>
    </Link>
  );
}
