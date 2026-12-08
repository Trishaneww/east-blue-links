import { AvailabilityDay } from '@/components/free-days/availability-day';
import { OwnAvailabilityDays } from '@/components/free-days/own-availability-days';
import { FriendAvatar } from '@/components/friend-avatar';
import {
  AVAILABILITY_CELL_CLASS_NAMES,
  AVAILABILITY_LABELS,
  AVAILABILITY_STATUSES,
} from '@/constants/availability';
import { isCalendarDate } from '@/lib/calendar-grid';
import { formatDayOfMonth, formatShortWeekday } from '@/lib/formatters';
import type { AvailabilityRow } from '@/lib/free-days';
import { findDayTheme } from '@/lib/themes';
import { cn } from '@/lib/utils';

interface AvailabilityGridProps {
  weekDates: string[];
  availabilityRows: AvailabilityRow[];
  allFreeDates: string[];
}

export function AvailabilityGrid({
  weekDates,
  availabilityRows,
  allFreeDates,
}: AvailabilityGridProps) {
  const allFreeDateSet = new Set(allFreeDates);
  return (
    <section className="rounded-xl border border-border bg-background px-3 py-3.5 lg:px-5 lg:py-4">
      <div className="grid grid-cols-[70px_repeat(7,minmax(0,1fr))] items-center gap-[5px] lg:grid-cols-[104px_repeat(7,minmax(0,1fr))] lg:gap-1.5">
        <span />
        {weekDates.map((date) => (
          <WeekdayHeading key={date} date={date} />
        ))}
        {availabilityRows.map((row) => (
          <AvailabilityRowCells key={row.crewMember.id} row={row} />
        ))}
        <span className="pt-1 text-[11px] font-medium text-brand-text">
          All free
        </span>
        {weekDates.map((date) => (
          <div key={date} className="flex justify-center pt-1.5">
            {allFreeDateSet.has(date) && (
              <span
                role="img"
                aria-label="Everyone’s free"
                className="size-2 rounded-full bg-all-free"
              />
            )}
          </div>
        ))}
      </div>
      <ul className="mt-3 flex gap-3.5 border-t border-border pt-3 text-xs text-ink-secondary">
        {AVAILABILITY_STATUSES.map((status) => (
          <li key={status} className="flex items-center gap-1.5">
            <span
              className={cn('size-3 rounded', AVAILABILITY_CELL_CLASS_NAMES[status])}
            />
            {AVAILABILITY_LABELS[status]}
          </li>
        ))}
      </ul>
    </section>
  );
}

function WeekdayHeading({ date }: { date: string }) {
  const theme = findDayTheme(date);
  const isOutsideCalendar = !isCalendarDate(date);
  return (
    <div
      className={cn(
        'rounded-lg py-0.5 text-center',
        isOutsideCalendar && 'text-taken',
      )}
      style={
        theme && {
          background: theme.labelBackground ?? theme.background,
          color: theme.textColor,
        }
      }
    >
      <p
        className={cn(
          'text-[10px] font-medium',
          !theme && !isOutsideCalendar && 'text-ink-muted',
        )}
      >
        {formatShortWeekday(date)}
      </p>
      <p className="text-sm font-medium tabular-nums">
        {formatDayOfMonth(date)}
      </p>
    </div>
  );
}

function AvailabilityRowCells({ row }: { row: AvailabilityRow }) {
  return (
    <>
      <div className="flex min-w-0 items-center gap-1.5">
        <FriendAvatar
          friendId={row.crewMember.id}
          name={row.crewMember.name}
          avatarId={row.crewMember.avatarId}
          size="xs"
        />
        <span className="truncate text-xs font-medium text-ink">
          {row.isCurrentFriend ? 'You' : row.crewMember.name}
        </span>
      </div>
      {row.isCurrentFriend ? (
        <OwnAvailabilityDays savedCells={row.cells} />
      ) : (
        row.cells.map((cell) => <AvailabilityDay key={cell.date} cell={cell} />)
      )}
    </>
  );
}
