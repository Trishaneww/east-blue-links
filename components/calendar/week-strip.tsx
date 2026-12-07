import { WEEKDAY_SHORT_NAMES } from '@/constants/calendar';
import { isCalendarDate } from '@/lib/calendar-grid';
import { listEventsOnDate } from '@/lib/event-schedule';
import type { CalendarEvent } from '@/lib/events';
import { formatDayOfMonth } from '@/lib/formatters';
import { buildDayThemeStyle, findDayTheme } from '@/lib/themes';
import { cn } from '@/lib/utils';

interface WeekStripProps {
  weekDates: string[];
  events: CalendarEvent[];
  todayIsoDate: string;
}

export function WeekStrip({ weekDates, events, todayIsoDate }: WeekStripProps) {
  return (
    <div className="grid grid-cols-7 justify-items-center">
      {weekDates.map((isoDate, weekdayIndex) => {
        const isInCalendar = isCalendarDate(isoDate);
        const isToday = isoDate === todayIsoDate;
        const theme = isToday ? undefined : findDayTheme(isoDate);
        const hasPlans = listEventsOnDate(events, isoDate).length > 0;
        const ThemeIcon = theme?.icon;

        return (
          <a
            key={isoDate}
            href={isInCalendar ? `#day-${isoDate}` : undefined}
            aria-disabled={!isInCalendar}
            className="flex flex-col items-center gap-1.5"
          >
            <span className="text-caption font-medium text-ink-muted">
              {WEEKDAY_SHORT_NAMES[weekdayIndex]}
            </span>
            <span
              style={theme ? buildDayThemeStyle(theme) : undefined}
              className={cn(
                'flex size-[42px] items-center justify-center rounded-full text-body font-medium tabular-nums',
                isToday && 'bg-brand text-white',
                !isToday &&
                  !theme &&
                  (isInCalendar ? 'bg-panel text-ink' : 'text-taken'),
              )}
            >
              {formatDayOfMonth(isoDate)}
            </span>
            <span className="flex h-2.5 items-center">
              {ThemeIcon ? (
                <ThemeIcon
                  className="size-2.5"
                  style={{ color: theme.pillIconColor }}
                  strokeWidth={2}
                />
              ) : (
                hasPlans && (
                  <span className="size-[5px] rounded-full bg-brand" />
                )
              )}
            </span>
          </a>
        );
      })}
    </div>
  );
}
