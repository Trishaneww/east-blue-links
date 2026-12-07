import { PlanCard } from '@/components/calendar/plan-card';
import { ThemeCard } from '@/components/calendar/theme-card';
import type { CrewMember } from '@/lib/crew';
import { listAgendaDays } from '@/lib/event-schedule';
import type { CalendarEvent } from '@/lib/events';
import { formatDayOfMonth, formatShortWeekday } from '@/lib/formatters';

interface WeekAgendaProps {
  weekDates: string[];
  events: CalendarEvent[];
  crewMembersById: Map<string, CrewMember>;
}

export function WeekAgenda({
  weekDates,
  events,
  crewMembersById,
}: WeekAgendaProps) {
  const agendaDays = listAgendaDays(weekDates, events);

  return (
    <div className="flex flex-col gap-2.5 border-t border-border pt-4">
      {agendaDays.length === 0 && (
        <p className="py-6 text-center text-sm text-ink-muted">
          Nothing planned this week yet.
        </p>
      )}
      {agendaDays.map((agendaDay) => (
        <div
          key={agendaDay.isoDate}
          id={`day-${agendaDay.isoDate}`}
          className="flex scroll-mt-4 gap-3"
        >
          <div className="w-10 shrink-0 pt-1">
            <p className="text-caption font-medium text-ink-muted">
              {formatShortWeekday(agendaDay.isoDate)}
            </p>
            <p className="text-[20px] font-medium tracking-[-0.02em] text-ink tabular-nums">
              {formatDayOfMonth(agendaDay.isoDate)}
            </p>
          </div>
          <div className="flex min-w-0 grow flex-col gap-2.5">
            {agendaDay.theme?.agendaNote && agendaDay.events.length === 0 && (
              <ThemeCard theme={agendaDay.theme} />
            )}
            {agendaDay.events.map((event) => (
              <PlanCard
                key={event.id}
                event={event}
                crewMembersById={crewMembersById}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
