import "server-only";

import { ACTIVITY_PANEL_LIMIT } from "@/constants/activity";
import { listActivityEntries } from "@/lib/activity";
import { buildCrewMembersById, listCrewMembers } from "@/lib/crew";
import { findNextUpEvent } from "@/lib/event-schedule";
import { listVisibleEvents } from "@/lib/events";
import type { Friend } from "@/lib/friends";
import { listPlansWaitingOnFriend } from "@/lib/rsvps";
import { getTodayIsoDate } from "@/lib/today";

export async function loadCalendarPage(friend: Friend) {
  const [events, crewMembers, activityEntries] = await Promise.all([
    listVisibleEvents(friend.id),
    listCrewMembers(),
    listActivityEntries(friend.id, { limit: ACTIVITY_PANEL_LIMIT }),
  ]);

  const todayIsoDate = getTodayIsoDate();
  return {
    events,
    waitingEvents: listPlansWaitingOnFriend(events, friend.id, todayIsoDate),
    nextUpEvent: findNextUpEvent(events, todayIsoDate),
    crewMembers,
    crewMembersById: buildCrewMembersById(crewMembers),
    activityEntries,
    todayIsoDate,
    now: new Date(),
  };
}
