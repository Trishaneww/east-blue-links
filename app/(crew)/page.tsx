import { LaptopDashboard } from "@/components/calendar/laptop-dashboard";
import { PhoneHome } from "@/components/calendar/phone-home";
import { AddPlanButton } from "@/components/plans/add-plan-button";
import {
  buildMonthGridDates,
  clampToCalendar,
  findMonthStartDate,
  findWeekStartDate,
  listWeekDates,
  parseWeekSlug,
  pickDefaultPlanDate,
} from "@/lib/calendar-grid";
import { loadCalendarPage } from "@/lib/calendar-page";
import { requireCurrentFriend } from "@/lib/current-friend";

export default async function HomePage({ searchParams }: PageProps<"/">) {
  const friend = await requireCurrentFriend();
  const { week } = await searchParams;
  const calendarPage = await loadCalendarPage(friend);
  const anchorDate = clampToCalendar(calendarPage.todayIsoDate);
  const weekStartDate = parseWeekSlug(week) ?? findWeekStartDate(anchorDate);
  const monthStartDate = findMonthStartDate(anchorDate);

  return (
    <>
      <PhoneHome
        friendName={friend.name}
        weekStartDate={weekStartDate}
        todayIsoDate={calendarPage.todayIsoDate}
        events={calendarPage.events}
        crewMembersById={calendarPage.crewMembersById}
      />
      <LaptopDashboard
        currentFriendId={friend.id}
        monthStartDate={monthStartDate}
        defaultPlanDate={pickDefaultPlanDate(buildMonthGridDates(monthStartDate), calendarPage.todayIsoDate)}
        {...calendarPage}
      />
      <AddPlanButton
        currentFriendId={friend.id}
        crewMembers={calendarPage.crewMembers}
        defaultDate={pickDefaultPlanDate(listWeekDates(weekStartDate), calendarPage.todayIsoDate)}
        type="floating"
      />
    </>
  );
}
