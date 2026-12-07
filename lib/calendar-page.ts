import "server-only";

import { ACTIVITY_PANEL_LIMIT } from "@/constants/activity";
import { listActivityEntries } from "@/lib/activity";
import { buildCrewMembersById, listCrewMembers } from "@/lib/crew";
import { listVisibleEvents } from "@/lib/events";
import type { Friend } from "@/lib/friends";
import { getTodayIsoDate } from "@/lib/today";

export async function loadCalendarPage(friend: Friend) {
  const [events, crewMembers, activityEntries] = await Promise.all([
    listVisibleEvents(friend.id),
    listCrewMembers(),
    listActivityEntries(friend.id, { limit: ACTIVITY_PANEL_LIMIT }),
  ]);

  return {
    events,
    crewMembers,
    crewMembersById: buildCrewMembersById(crewMembers),
    activityEntries,
    todayIsoDate: getTodayIsoDate(),
    now: new Date(),
  };
}
