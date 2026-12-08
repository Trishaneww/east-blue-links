import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import type { CalendarEvent } from '@/lib/events';
import { formatEventDates } from '@/lib/event-schedule';
import { formatQuantity } from '@/lib/formatters';

interface PhotoPlanSuggestionsProps {
  suggestedPlans: CalendarEvent[];
  photoCountByEventId: Map<string, number>;
}

export function PhotoPlanSuggestions({ suggestedPlans, photoCountByEventId }: PhotoPlanSuggestionsProps) {
  return (
    <section>
      <h2 className="text-subtitle font-medium tracking-normal text-ink">Add photos to</h2>
      <p className="mt-1 text-label text-ink-muted">Pick a hangout, then tap Add photos.</p>
      {suggestedPlans.length === 0 ? (
        <p className="mt-4 text-label text-ink-muted">No plans yet. Add one from the calendar.</p>
      ) : (
        <ul className="mt-3 flex flex-col">
          {suggestedPlans.map((plan) => {
            const photoCount = photoCountByEventId.get(plan.id) ?? 0;
            return (
              <li key={plan.id} className="border-t border-divider first:border-t-0">
                <Link
                  href={`/plans/${plan.id}`}
                  className="group flex items-center gap-3 py-3"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-body text-ink group-hover:text-brand">{plan.title}</span>
                    <span className="mt-0.5 block text-caption text-ink-muted tabular-nums">
                      {formatEventDates(plan)} ·{' '}
                      {photoCount === 0 ? 'No photos yet' : formatQuantity(photoCount, 'photo')}
                    </span>
                  </span>
                  <ChevronRight className="size-4 shrink-0 text-ink-muted group-hover:text-brand" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
