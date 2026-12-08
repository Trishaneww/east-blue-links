import Link from 'next/link';

import type { CalendarEvent } from '@/lib/events';
import { formatEventDates, formatEventShortTime } from '@/lib/event-schedule';
import { formatRsvpCounts } from '@/lib/rsvps';

export function NextUpCard({ event }: { event: CalendarEvent | null }) {
  return (
    <section className="min-w-0 flex-[1.5] rounded-[10px] bg-background px-5 py-4">
      <div className="flex justify-between text-label">
        <h2 className="text-ink-secondary">Next up</h2>
        {event && (
          <Link href={`/plans/${event.id}`} className="text-brand hover:text-brand-text">
            View
          </Link>
        )}
      </div>
      <p className="mt-1 truncate text-title text-ink">
        {event ? event.title : 'Nothing yet'}
      </p>
      <p className="mt-1 truncate text-caption text-ink-muted tabular-nums">
        {event
          ? [formatEventDates(event), formatEventShortTime(event), formatRsvpCounts(event)].join(' · ')
          : 'Add a plan and it shows up here'}
      </p>
    </section>
  );
}
