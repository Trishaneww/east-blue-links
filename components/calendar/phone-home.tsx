import { CalendarRange, ChevronLeft, ChevronRight } from 'lucide-react';

import { RoundLinkButton } from '@/components/calendar/round-link-button';
import { WeekAgenda } from '@/components/calendar/week-agenda';
import { WeekStrip } from '@/components/calendar/week-strip';
import { CountdownPills } from '@/components/countdown-pills';
import {
  clampToCalendar,
  findAdjacentWeekStartDates,
  findMonthStartDate,
  formatMonthSlug,
  listWeekDates,
} from '@/lib/calendar-grid';
import type { CrewMember } from '@/lib/crew';
import { listEventsInRange } from '@/lib/event-schedule';
import type { CalendarEvent } from '@/lib/events';
import { formatQuantity, formatWeekRange } from '@/lib/formatters';

interface PhoneHomeProps {
  friendName: string;
  weekStartDate: string;
  todayIsoDate: string;
  events: CalendarEvent[];
  crewMembersById: Map<string, CrewMember>;
}

export function PhoneHome({
  friendName,
  weekStartDate,
  todayIsoDate,
  events,
  crewMembersById,
}: PhoneHomeProps) {
  const weekDates = listWeekDates(weekStartDate);
  const weekEndDate = weekDates.at(-1)!;
  const weekEvents = listEventsInRange(events, weekStartDate, weekEndDate);
  const { previousWeekStartDate, nextWeekStartDate } =
    findAdjacentWeekStartDates(weekStartDate);

  return (
    <div className="flex flex-col gap-[18px] lg:hidden">
      <h1 className="text-page-title text-ink">
        Hi {friendName}.{' '}
        <span className="text-headline-grey">
          {formatQuantity(weekEvents.length, 'plan')} this week.
        </span>
      </h1>
      <CountdownPills todayIsoDate={todayIsoDate} includesCalendarEnd={false} />
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-ink tabular-nums">
          {formatWeekRange(weekStartDate, weekEndDate)}
        </p>
        <div className="flex gap-2">
          <RoundLinkButton
            href={`/calendar/${formatMonthSlug(findMonthStartDate(clampToCalendar(weekStartDate)))}`}
            label="Month view"
            icon={CalendarRange}
          />
          <RoundLinkButton
            href={previousWeekStartDate && `/?week=${previousWeekStartDate}`}
            label="Previous week"
            icon={ChevronLeft}
          />
          <RoundLinkButton
            href={nextWeekStartDate && `/?week=${nextWeekStartDate}`}
            label="Next week"
            icon={ChevronRight}
          />
        </div>
      </div>
      <WeekStrip
        weekDates={weekDates}
        events={weekEvents}
        todayIsoDate={todayIsoDate}
      />
      <WeekAgenda
        weekDates={weekDates}
        events={weekEvents}
        crewMembersById={crewMembersById}
      />
    </div>
  );
}
