import { ChartRose } from '@/components/chart-rose';
import { CompactMonthGrid } from '@/components/calendar/compact-month-grid';
import { MonthTabs } from '@/components/calendar/month-tabs';
import { TripCard } from '@/components/calendar/trip-card';
import type { CalendarMonth } from '@/constants/calendar';
import type { CrewMember } from '@/lib/crew';
import { listEventsInRange } from '@/lib/event-schedule';
import type { CalendarEvent } from '@/lib/events';
import { formatQuantity } from '@/lib/formatters';

interface PhoneMonthProps {
  month: CalendarMonth;
  todayIsoDate: string;
  events: CalendarEvent[];
  crewMembersById: Map<string, CrewMember>;
}

export function PhoneMonth({
  month,
  todayIsoDate,
  events,
  crewMembersById,
}: PhoneMonthProps) {
  const monthEvents = listEventsInRange(events, month.startDate, month.endDate);
  const trips = monthEvents.filter((event) => event.type === 'trip');

  return (
    <div className="flex flex-col gap-[18px] lg:hidden">
      <ChartRose type="phone" />
      <h1 className="text-page-title text-ink">
        {month.label}.{' '}
        <span className="text-headline-grey">
          {formatQuantity(monthEvents.length, 'plan')} so far.
        </span>
      </h1>
      <MonthTabs activeMonthStartDate={month.startDate} />
      <CompactMonthGrid
        monthStartDate={month.startDate}
        todayIsoDate={todayIsoDate}
        events={monthEvents}
      />
      {trips.map((trip) => (
        <TripCard key={trip.id} trip={trip} crewMembersById={crewMembersById} />
      ))}
    </div>
  );
}
