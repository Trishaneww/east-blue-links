import { ActivityFeed } from "@/components/activity/activity-feed";
import { ActivityFilters } from "@/components/activity/activity-filters";
import { ACTIVITY_FEED_LIMIT, ACTIVITY_FILTERS } from "@/constants/activity";
import { listActivityEntries } from "@/lib/activity";
import { buildCrewMembersById, listCrewMembers } from "@/lib/crew";
import { requireCurrentFriend } from "@/lib/current-friend";
import { getTodayIsoDate } from "@/lib/today";

export default async function ActivityPage({ searchParams }: PageProps<"/activity">) {
  const friend = await requireCurrentFriend();
  const { filter } = await searchParams;
  const activeFilter = ACTIVITY_FILTERS.find((activityFilter) => activityFilter.value === filter) ?? ACTIVITY_FILTERS[0];
  const [entries, crewMembers] = await Promise.all([
    listActivityEntries(friend.id, { actions: activeFilter.actions, limit: ACTIVITY_FEED_LIMIT }),
    listCrewMembers(),
  ]);

  return (
    <div className="flex max-w-2xl flex-col gap-[18px]">
      <h1 className="text-page-title text-ink lg:mt-12 lg:text-display">
        Activity. <span className="text-headline-grey">Every change, and who made it.</span>
      </h1>
      <ActivityFilters activeFilter={activeFilter.value} />
      <ActivityFeed entries={entries} todayIsoDate={getTodayIsoDate()} crewMembersById={buildCrewMembersById(crewMembers)} />
    </div>
  );
}
