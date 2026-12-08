import { formatQuantity } from '@/lib/formatters';
import type { PhotoPlanOption } from '@/lib/scrapbook';

export function PhotoPlanSummary({ photoPlanOption }: { photoPlanOption: PhotoPlanOption }) {
  return (
    <span className="min-w-0 flex-1">
      <span className="block truncate text-body text-ink group-hover:text-brand">{photoPlanOption.title}</span>
      <span className="mt-0.5 block text-caption text-ink-muted tabular-nums">
        {photoPlanOption.datesLabel} ·{' '}
        {photoPlanOption.photoCount === 0 ? 'No photos yet' : formatQuantity(photoPlanOption.photoCount, 'photo')}
      </span>
    </span>
  );
}
