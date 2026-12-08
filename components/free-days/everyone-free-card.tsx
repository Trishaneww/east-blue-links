import { AddPlanButton } from '@/components/plans/add-plan-button';
import type { CrewMember } from '@/lib/crew';
import {
  formatDayOfMonth,
  formatNarrowWeekday,
  formatWeekdayMonthDay,
  formatWeekdaySpans,
} from '@/lib/formatters';
import { cn } from '@/lib/utils';

interface EveryoneFreeCardProps {
  weekDates: string[];
  allFreeDates: string[];
  currentFriendId: string;
  crewMembers: CrewMember[];
}

export function EveryoneFreeCard({
  weekDates,
  allFreeDates,
  currentFriendId,
  crewMembers,
}: EveryoneFreeCardProps) {
  const [firstFreeDate] = allFreeDates;
  const allFreeDateSet = new Set(allFreeDates);
  const isFreeAllWeek = allFreeDates.length === weekDates.length;

  return (
    <section className="rounded-xl border border-border bg-panel px-[18px] pt-4 pb-[18px]">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[13px] text-ink-muted">Everyone’s free</h2>
        <span className="text-xs text-ink-muted tabular-nums">
          {allFreeDates.length} of {weekDates.length} days
        </span>
      </div>
      <p className="mt-1 text-lg font-medium text-ink">
        {isFreeAllWeek
          ? 'Every day this week'
          : firstFreeDate
            ? formatWeekdaySpans(allFreeDates)
            : 'No day yet'}
      </p>
      <ol className="mt-3.5 grid grid-cols-7 gap-1.5">
        {weekDates.map((date) => (
          <FreeDayTile key={date} date={date} isFree={allFreeDateSet.has(date)} />
        ))}
      </ol>
      {firstFreeDate && (
        <div className="mt-4">
          <AddPlanButton
            currentFriendId={currentFriendId}
            crewMembers={crewMembers}
            defaultDate={firstFreeDate}
            type="primary"
          />
        </div>
      )}
    </section>
  );
}

function FreeDayTile({ date, isFree }: { date: string; isFree: boolean }) {
  return (
    <li
      aria-label={`${formatWeekdayMonthDay(date)}, ${isFree ? 'everyone’s free' : 'not everyone’s free'}`}
      className={cn(
        'flex flex-col items-center gap-0.5 rounded-lg py-2 tabular-nums',
        isFree
          ? 'bg-all-free text-white'
          : 'border border-border bg-background text-ink-muted',
      )}
    >
      <span className={cn('text-[10px] font-medium', !isFree && 'opacity-70')}>
        {formatNarrowWeekday(date)}
      </span>
      <span className="text-sm font-medium">{formatDayOfMonth(date)}</span>
    </li>
  );
}
