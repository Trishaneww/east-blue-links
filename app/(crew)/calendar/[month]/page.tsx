import { notFound } from "next/navigation";

import { LaptopDashboard } from "@/components/calendar/laptop-dashboard";
import { PhoneMonth } from "@/components/calendar/phone-month";
import { AddPlanButton } from "@/components/plans/add-plan-button";
import { listDatesBetween, parseMonthSlug, pickDefaultPlanDate } from "@/lib/calendar-grid";
import { loadCalendarPage } from "@/lib/calendar-page";
import { requireCurrentFriend } from "@/lib/current-friend";

export default async function MonthPage({ params }: PageProps<"/calendar/[month]">) {
  const friend = await requireCurrentFriend();
  const month = parseMonthSlug((await params).month);
  if (!month) notFound();

  const calendarPage = await loadCalendarPage(friend);
  const defaultPlanDate = pickDefaultPlanDate(listDatesBetween(month.startDate, month.endDate), calendarPage.todayIsoDate);

  return (
    <>
      <PhoneMonth
        month={month}
        todayIsoDate={calendarPage.todayIsoDate}
        events={calendarPage.events}
        crewMembersById={calendarPage.crewMembersById}
      />
      <LaptopDashboard currentFriendId={friend.id} monthStartDate={month.startDate} defaultPlanDate={defaultPlanDate} {...calendarPage} />
      <AddPlanButton currentFriendId={friend.id} crewMembers={calendarPage.crewMembers} defaultDate={defaultPlanDate} type="floating" />
    </>
  );
}
