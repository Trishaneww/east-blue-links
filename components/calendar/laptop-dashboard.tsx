import { ActivityPanel } from '@/components/activity/activity-panel';
import { CountdownCard } from '@/components/calendar/countdown-card';
import { MonthPlanner } from '@/components/calendar/month-planner';
import { MonthSwitcher } from '@/components/calendar/month-switcher';
import { NextUpCard } from '@/components/calendar/next-up-card';
import { PlanSearchField } from '@/components/calendar/plan-search-field';
import { WaitingOnYou } from '@/components/calendar/waiting-on-you';
import { CountdownPills } from '@/components/countdown-pills';
import { AddPlanButton } from '@/components/plans/add-plan-button';
import type { ActivityEntry } from '@/lib/activity';
import type { CrewMember } from '@/lib/crew';
import { listDashboardCountdowns } from '@/lib/countdowns';
import type { CalendarEvent } from '@/lib/events';
import { formatLongMonthDay, formatLongWeekday } from '@/lib/formatters';

interface LaptopDashboardProps {
  currentFriendId: string;
  monthStartDate: string;
  todayIsoDate: string;
  defaultPlanDate: string;
  events: CalendarEvent[];
  waitingEvents: CalendarEvent[];
  nextUpEvent: CalendarEvent | null;
  activityEntries: ActivityEntry[];
  now: Date;
  crewMembers: CrewMember[];
  crewMembersById: Map<string, CrewMember>;
}

export function LaptopDashboard({
  currentFriendId,
  monthStartDate,
  todayIsoDate,
  defaultPlanDate,
  events,
  waitingEvents,
  nextUpEvent,
  activityEntries,
  now,
  crewMembers,
  crewMembersById,
}: LaptopDashboardProps) {
  return (
    <div className="relative hidden lg:block">
      <PlanSearchField />
      <h1 className="mt-12 text-display text-ink">
        {formatLongWeekday(todayIsoDate)},{' '}
        <span className="text-headline-grey">
          {formatLongMonthDay(todayIsoDate)}
        </span>
      </h1>
      <CountdownPills
        todayIsoDate={todayIsoDate}
        includesCalendarEnd
        className="mt-3.5"
      />

      <div className="mt-8 flex items-center justify-between border-b border-divider pb-3">
        <h2 className="text-title text-ink">Your overview</h2>
        <div className="flex gap-2">
          <MonthSwitcher monthStartDate={monthStartDate} />
          <AddPlanButton
            currentFriendId={currentFriendId}
            crewMembers={crewMembers}
            defaultDate={defaultPlanDate}
            type="inline"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 max-w-[720px] flex-[999_1_620px] flex-col gap-2 rounded-xl bg-panel p-2">
          <div className="flex gap-2">
            <NextUpCard event={nextUpEvent} />
            {listDashboardCountdowns(todayIsoDate).map((progress) => (
              <CountdownCard key={progress.countdown.type} progress={progress} />
            ))}
          </div>
          <MonthPlanner
            monthStartDate={monthStartDate}
            todayIsoDate={todayIsoDate}
            events={events}
            crewMembersById={crewMembersById}
          />
        </div>
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-9 rounded-xl bg-panel px-6 py-[22px]">
          <WaitingOnYou
            waitingEvents={waitingEvents}
            crewMembersById={crewMembersById}
          />
          <ActivityPanel
            entries={activityEntries}
            now={now}
            crewMembersById={crewMembersById}
          />
        </div>
      </div>
    </div>
  );
}
