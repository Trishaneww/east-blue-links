import Link from 'next/link';

import { WEEKDAY_INITIALS } from '@/constants/calendar';
import { buildMonthCells, findWeekStartDate } from '@/lib/calendar-grid';
import { listEventsOnDate } from '@/lib/event-schedule';
import type { CalendarEvent } from '@/lib/events';
import { formatDayOfMonth } from '@/lib/formatters';
import { buildDayThemeStyle, findDayTheme } from '@/lib/themes';
import { cn } from '@/lib/utils';

interface CompactMonthGridProps {
  monthStartDate: string;
  todayIsoDate: string;
  events: CalendarEvent[];
}

export function CompactMonthGrid({
  monthStartDate,
  todayIsoDate,
  events,
}: CompactMonthGridProps) {
  return (
    <div className="rounded-xl border border-border bg-background p-3">
      <div className="mb-1.5 grid grid-cols-7 text-center text-[11px] font-medium text-ink-muted">
        {WEEKDAY_INITIALS.map((initial, index) => (
          <span key={index}>{initial}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {buildMonthCells(monthStartDate).map((isoDate, index) => {
          if (!isoDate) return <span key={`blank-${index}`} />;
          const isToday = isoDate === todayIsoDate;
          const theme = isToday ? undefined : findDayTheme(isoDate);
          const hasPlans = listEventsOnDate(events, isoDate).length > 0;
          return (
            <Link
              key={isoDate}
              href={`/?week=${findWeekStartDate(isoDate)}#day-${isoDate}`}
              style={theme ? buildDayThemeStyle(theme) : undefined}
              className={cn(
                'flex h-[42px] flex-col items-center justify-center gap-0.5 rounded-[10px] text-sm font-medium tabular-nums',
                isToday
                  ? 'bg-brand text-white'
                  : !theme && 'text-ink hover:bg-panel',
              )}
            >
              {formatDayOfMonth(isoDate)}
              {theme ? (
                <theme.icon
                  className="size-2.5"
                  style={{ color: theme.cellIconColor }}
                  strokeWidth={2}
                />
              ) : (
                <span
                  className={cn(
                    'size-1 rounded-full',
                    hasPlans && (isToday ? 'bg-white' : 'bg-brand'),
                  )}
                />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
