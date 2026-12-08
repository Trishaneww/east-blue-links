import { isSameMonth, parseISO } from 'date-fns';
import Link from 'next/link';

import { PlanDot } from '@/components/calendar/plan-dot';
import {
  MONTH_PLANNER_PLAN_LIMIT,
  WEEKDAY_SHORT_NAMES,
} from '@/constants/calendar';
import { buildMonthGridDates, isCalendarDate } from '@/lib/calendar-grid';
import { formatCrewMemberName, type CrewMember } from '@/lib/crew';
import { formatEventShortTime, listEventsOnDate } from '@/lib/event-schedule';
import type { CalendarEvent } from '@/lib/events';
import { formatDayOfMonth, formatMonthDay } from '@/lib/formatters';
import { buildDayThemeStyle, findDayTheme } from '@/lib/themes';
import { cn } from '@/lib/utils';

interface MonthPlannerProps {
  monthStartDate: string;
  todayIsoDate: string;
  events: CalendarEvent[];
  crewMembersById: Map<string, CrewMember>;
}

export function MonthPlanner({
  monthStartDate,
  todayIsoDate,
  events,
  crewMembersById,
}: MonthPlannerProps) {
  return (
    <div className="overflow-x-auto rounded-[10px] bg-background">
      <div className="min-w-[640px]">
        <div className="grid grid-cols-7 border-b border-divider">
          {WEEKDAY_SHORT_NAMES.map((weekdayName) => (
            <span
              key={weekdayName}
              className="px-3 py-2.5 text-caption font-medium text-ink-muted"
            >
              {weekdayName}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {buildMonthGridDates(monthStartDate).map((isoDate) => (
            <MonthPlannerDay
              key={isoDate}
              isoDate={isoDate}
              monthStartDate={monthStartDate}
              isToday={isoDate === todayIsoDate}
              events={listEventsOnDate(events, isoDate)}
              crewMembersById={crewMembersById}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface MonthPlannerDayProps {
  isoDate: string;
  monthStartDate: string;
  isToday: boolean;
  events: CalendarEvent[];
  crewMembersById: Map<string, CrewMember>;
}

function MonthPlannerDay({
  isoDate,
  monthStartDate,
  isToday,
  events,
  crewMembersById,
}: MonthPlannerDayProps) {
  const isInCalendar = isCalendarDate(isoDate);
  const theme = isInCalendar ? findDayTheme(isoDate) : undefined;
  const isOtherMonth = !isSameMonth(
    parseISO(isoDate),
    parseISO(monthStartDate),
  );
  const labelStyle = theme?.labelBackground
    ? { backgroundColor: theme.labelBackground }
    : undefined;
  const hiddenPlanCount = events.length - MONTH_PLANNER_PLAN_LIMIT;

  return (
    <div
      style={
        theme ? { ...buildDayThemeStyle(theme), border: undefined } : undefined
      }
      className={cn(
        'flex min-h-[84px] flex-col gap-1 border-r border-b border-divider px-2.5 py-2 [&:nth-child(7n)]:border-r-0',
        !isInCalendar && 'bg-cell-outside',
      )}
    >
      <div className="flex items-center justify-between">
        <span
          style={labelStyle}
          className={cn(
            'rounded-md py-0.5 text-label font-medium tabular-nums',
            labelStyle && 'px-1',
            isToday &&
              'flex size-6 items-center justify-center rounded-full bg-brand py-0 text-caption text-white',
            !isInCalendar && 'text-taken',
          )}
        >
          {isOtherMonth && isInCalendar && isoDate.endsWith('-01')
            ? formatMonthDay(isoDate)
            : formatDayOfMonth(isoDate)}
        </span>
        {theme && (
          <theme.icon
            className="size-3.5"
            style={{ color: theme.cellIconColor }}
            strokeWidth={1.8}
          />
        )}
      </div>

      {isInCalendar &&
        events.slice(0, MONTH_PLANNER_PLAN_LIMIT).map((event) => (
          <Link
            key={event.id}
            href={`/plans/${event.id}`}
            style={labelStyle}
            className={cn(
              'flex min-w-0 items-baseline gap-1.5 rounded-md hover:opacity-80',
              labelStyle && 'px-1.5 py-0.5',
            )}
          >
            <PlanDot
              creatorId={event.createdBy}
              className="size-1.5 -translate-y-px"
            />
            <span className="min-w-0">
              <span
                className={cn(
                  'block truncate text-caption leading-[1.35] font-medium',
                  !theme && 'text-ink',
                )}
              >
                {event.title}
              </span>
              <span
                className={cn(
                  'block truncate text-[11px]',
                  !theme && 'text-ink-muted',
                )}
              >
                {formatEventShortTime(event)} ·{' '}
                {formatCrewMemberName(crewMembersById, event.createdBy)}
              </span>
            </span>
          </Link>
        ))}
      {hiddenPlanCount > 0 && (
        <span className="text-[11px] text-ink-muted">
          +{hiddenPlanCount} more
        </span>
      )}
      {theme && events.length === 0 && (
        <p
          style={labelStyle}
          className={cn(
            'mt-auto self-start rounded-md text-caption font-medium whitespace-nowrap',
            labelStyle && 'px-1.5 py-px',
          )}
        >
          {theme.label}
        </p>
      )}
    </div>
  );
}
