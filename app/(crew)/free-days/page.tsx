import { AvailabilityGrid } from '@/components/free-days/availability-grid';
import { EveryoneFreeCard } from '@/components/free-days/everyone-free-card';
import { WeekTabs } from '@/components/free-days/week-tabs';
import { listAvailabilityBetween } from '@/lib/availability';
import {
  clampToCalendar,
  findWeekStartDate,
  listWeekDates,
  parseWeekSlug,
} from '@/lib/calendar-grid';
import { listCrewMembers } from '@/lib/crew';
import { requireCurrentFriend } from '@/lib/current-friend';
import {
  buildAvailabilityRows,
  listAllFreeDates,
  listFreeDaysWeeks,
} from '@/lib/free-days';
import { getTodayIsoDate } from '@/lib/today';

export default async function FreeDaysPage({
  searchParams,
}: PageProps<'/free-days'>) {
  const friend = await requireCurrentFriend();
  const { week } = await searchParams;
  const weekStartDate =
    parseWeekSlug(week) ??
    findWeekStartDate(clampToCalendar(getTodayIsoDate()));
  const weekDates = listWeekDates(weekStartDate);
  const [crewMembers, storedAvailability] = await Promise.all([
    listCrewMembers(),
    listAvailabilityBetween(weekDates[0], weekDates[6]),
  ]);
  const availabilityRows = buildAvailabilityRows(
    crewMembers,
    friend.id,
    weekDates,
    storedAvailability,
  );
  const allFreeDates = listAllFreeDates(availabilityRows);

  return (
    <div className="flex flex-col gap-[18px]">
      <h1 className="text-page-title text-ink lg:mt-12 lg:text-display">
        Free days.{' '}
        <span className="text-headline-grey">
          Tap your own row to mark each day.
        </span>
      </h1>
      <WeekTabs weeks={listFreeDaysWeeks()} activeWeekStartDate={weekStartDate} />
      <div className="flex flex-col gap-[18px] lg:mt-2.5 lg:flex-row lg:items-start lg:gap-6">
        <div className="min-w-0 lg:max-w-[820px] lg:flex-[999_1_620px]">
          <AvailabilityGrid
            weekDates={weekDates}
            availabilityRows={availabilityRows}
            allFreeDates={allFreeDates}
          />
        </div>
        <div className="min-w-0 lg:flex-[1_1_300px]">
          <EveryoneFreeCard
            weekDates={weekDates}
            allFreeDates={allFreeDates}
            currentFriendId={friend.id}
            crewMembers={crewMembers}
          />
        </div>
      </div>
    </div>
  );
}
