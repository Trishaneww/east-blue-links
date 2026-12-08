'use client';

import Link from 'next/link';

import { formatCompactWeekRange } from '@/lib/formatters';
import type { FreeDaysWeek } from '@/lib/free-days';
import { findDayThemeByType } from '@/lib/themes';
import { cn } from '@/lib/utils';

interface WeekTabsProps {
  weeks: FreeDaysWeek[];
  activeWeekStartDate: string;
}

export function WeekTabs({ weeks, activeWeekStartDate }: WeekTabsProps) {
  return (
    <nav
      aria-label="Weeks"
      className="-mx-5 flex gap-1.5 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0"
    >
      {weeks.map((week) => {
        const isActive = week.startDate === activeWeekStartDate;
        const theme = findDayThemeByType(week.themeType);
        const ThemeIcon = theme?.icon;
        return (
          <Link
            key={week.startDate}
            href={`/free-days?week=${week.startDate}`}
            aria-current={isActive ? 'page' : undefined}
            ref={
              isActive
                ? (node) => node?.scrollIntoView({ block: 'nearest', inline: 'center' })
                : undefined
            }
            className={cn(
              'flex h-[34px] shrink-0 items-center gap-1.5 rounded-full border px-3 text-label font-medium tabular-nums',
              isActive
                ? 'border-brand-faded bg-brand-soft text-brand-text'
                : 'border-border bg-background text-ink-secondary hover:bg-panel',
            )}
          >
            {ThemeIcon && (
              <ThemeIcon
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={1.8}
                style={{ color: theme?.pillIconColor }}
              />
            )}
            {formatCompactWeekRange(week.startDate, week.endDate)}
          </Link>
        );
      })}
    </nav>
  );
}
