import { ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react';
import Link from 'next/link';

import {
  findCalendarMonth,
  formatMonthSlug,
  shiftMonthStartDate,
} from '@/lib/calendar-grid';
import { formatMonthYear } from '@/lib/formatters';

export function MonthSwitcher({ monthStartDate }: { monthStartDate: string }) {
  const previousMonth = findCalendarMonth(
    shiftMonthStartDate(monthStartDate, -1),
  );
  const nextMonth = findCalendarMonth(shiftMonthStartDate(monthStartDate, 1));

  return (
    <div className="flex overflow-hidden rounded-md border border-divider bg-background">
      <MonthArrow
        monthStartDate={previousMonth?.startDate}
        label="Previous month"
        icon={ChevronLeft}
      />
      <span className="flex h-[34px] items-center border-x border-divider px-3 text-label font-medium text-ink tabular-nums">
        {formatMonthYear(monthStartDate)}
      </span>
      <MonthArrow
        monthStartDate={nextMonth?.startDate}
        label="Next month"
        icon={ChevronRight}
      />
    </div>
  );
}

interface MonthArrowProps {
  monthStartDate: string | undefined;
  label: string;
  icon: LucideIcon;
}

function MonthArrow({ monthStartDate, label, icon: Icon }: MonthArrowProps) {
  const iconElement = <Icon className="size-[18px]" strokeWidth={2} />;
  if (!monthStartDate) {
    return (
      <span
        aria-label={label}
        aria-disabled="true"
        className="flex size-[34px] items-center justify-center text-taken"
      >
        {iconElement}
      </span>
    );
  }
  return (
    <Link
      href={`/calendar/${formatMonthSlug(monthStartDate)}`}
      aria-label={label}
      className="flex size-[34px] items-center justify-center text-ink hover:bg-panel"
    >
      {iconElement}
    </Link>
  );
}
