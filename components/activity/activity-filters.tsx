import Link from 'next/link';

import { ACTIVITY_FILTERS, type ActivityFilter } from '@/constants/activity';
import { cn } from '@/lib/utils';

export function ActivityFilters({
  activeFilter,
}: {
  activeFilter: ActivityFilter;
}) {
  return (
    <nav aria-label="Filter activity" className="flex flex-wrap gap-1.5">
      {ACTIVITY_FILTERS.map((filter) => {
        const isActive = filter.value === activeFilter;
        return (
          <Link
            key={filter.value}
            href={
              filter.value === 'all'
                ? '/activity'
                : `/activity?filter=${filter.value}`
            }
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'flex h-[34px] items-center rounded-full border px-3.5 text-label font-medium',
              isActive
                ? 'border-brand-faded bg-brand-soft text-brand-text'
                : 'border-border bg-background text-ink-secondary hover:bg-panel',
            )}
          >
            {filter.label}
          </Link>
        );
      })}
    </nav>
  );
}
