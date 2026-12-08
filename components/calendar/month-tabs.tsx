import Link from 'next/link';

import { CALENDAR_MONTHS } from '@/constants/calendar';
import { formatMonthSlug } from '@/lib/calendar-grid';
import { cn } from '@/lib/utils';

export function MonthTabs({
  activeMonthStartDate,
}: {
  activeMonthStartDate: string;
}) {
  return (
    <nav
      aria-label="Month"
      className="flex self-start rounded-[10px] border border-border bg-panel p-[3px]"
    >
      {CALENDAR_MONTHS.map((month) => {
        const isActive = month.startDate === activeMonthStartDate;
        return (
          <Link
            key={month.startDate}
            href={`/calendar/${formatMonthSlug(month.startDate)}`}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'flex h-8 items-center rounded-md px-4 text-label font-medium',
              isActive
                ? 'bg-background text-ink shadow-[0_1px_3px_rgb(10_37_64/0.12)]'
                : 'text-ink-secondary',
            )}
          >
            {month.label}
          </Link>
        );
      })}
    </nav>
  );
}
