import { ActivityPanel } from '@/components/activity/activity-panel';
import { ChartRose } from '@/components/chart-rose';
import { MonthPlanner } from '@/components/calendar/month-planner';
import { MonthSwitcher } from '@/components/calendar/month-switcher';
import { PlanSearchField } from '@/components/calendar/plan-search-field';
import { AddPlanButton } from '@/components/plans/add-plan-button';
import type { ActivityEntry } from '@/lib/activity';
import type { CrewMember } from '@/lib/crew';
import type { CalendarEvent } from '@/lib/events';
import { formatLongMonthDay, formatLongWeekday } from '@/lib/formatters';

interface LaptopDashboardProps {
  currentFriendId: string;
  monthStartDate: string;
  todayIsoDate: string;
  defaultPlanDate: string;
  events: CalendarEvent[];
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
  activityEntries,
  now,
  crewMembers,
  crewMembersById,
}: LaptopDashboardProps) {
  return (
    <div className="relative hidden lg:block">
      <ChartRose type="laptop" />
      <PlanSearchField />
      <h1 className="mt-12 text-display tracking-[-0.025em] text-ink">
        {formatLongWeekday(todayIsoDate)},{' '}
        <span className="text-headline-grey">
          {formatLongMonthDay(todayIsoDate)}
        </span>
      </h1>

      <div className="mt-12 flex items-center justify-between border-b border-divider pb-3">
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
        <div className="min-w-0 max-w-[720px] flex-[999_1_620px] rounded-xl bg-panel p-2">
          <MonthPlanner
            monthStartDate={monthStartDate}
            todayIsoDate={todayIsoDate}
            events={events}
            crewMembersById={crewMembersById}
          />
        </div>
        <div className="min-w-0 flex-[1_1_300px] rounded-xl bg-panel px-6 py-[22px]">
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
