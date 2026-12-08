import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import { PhotoPlanSummary } from '@/components/scrapbook/photo-plan-summary';
import type { PhotoPlanOption } from '@/lib/scrapbook';

export function PhotoPlanSuggestions({ photoPlanOptions }: { photoPlanOptions: PhotoPlanOption[] }) {
  return (
    <section>
      <h2 className="text-subtitle font-medium tracking-normal text-ink">Add photos to</h2>
      <p className="mt-1 text-label text-ink-muted">Pick a hangout, then tap Add photos.</p>
      {photoPlanOptions.length === 0 ? (
        <p className="mt-4 text-label text-ink-muted">No plans yet. Add one from the calendar.</p>
      ) : (
        <ul className="mt-3 flex flex-col">
          {photoPlanOptions.map((photoPlanOption) => (
            <li key={photoPlanOption.id} className="border-t border-divider first:border-t-0">
              <Link href={`/plans/${photoPlanOption.id}`} className="group flex items-center gap-3 py-3">
                <PhotoPlanSummary photoPlanOption={photoPlanOption} />
                <ChevronRight className="size-4 shrink-0 text-ink-muted group-hover:text-brand" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
