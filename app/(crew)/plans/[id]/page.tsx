import { notFound } from "next/navigation";
import { z } from "zod";

import { DeletePlanButton } from "@/components/plans/delete-plan-button";
import { EditPlanButton } from "@/components/plans/edit-plan-button";
import { PlanHeader } from "@/components/plans/plan-header";
import { PlanHistory } from "@/components/plans/plan-history";
import { PlanNotes } from "@/components/plans/plan-notes";
import { RsvpSection } from "@/components/plans/rsvp-section";
import { WhosComing } from "@/components/plans/whos-coming";
import { ACTIVITY_FEED_LIMIT } from "@/constants/activity";
import { listActivityEntries } from "@/lib/activity";
import { buildCrewMembersById, listCrewMembers } from "@/lib/crew";
import { requireCurrentFriend } from "@/lib/current-friend";
import { findVisibleEvent } from "@/lib/events";
import { buildPlanFormFromEvent, listLockedInviteeIds } from "@/lib/plan-form";
import { findRsvpStatus, groupRsvpsByStatus, listPlanAudienceIds } from "@/lib/rsvps";

export default async function PlanPage({ params }: PageProps<"/plans/[id]">) {
  const friend = await requireCurrentFriend();
  const eventIdParse = z.uuid().safeParse((await params).id);
  if (!eventIdParse.success) notFound();
  const eventId = eventIdParse.data;

  const [event, crewMembers, historyEntries] = await Promise.all([
    findVisibleEvent(friend.id, eventId),
    listCrewMembers(),
    listActivityEntries(friend.id, { eventId, limit: ACTIVITY_FEED_LIMIT }),
  ]);
  if (!event) notFound();
  const crewMembersById = buildCrewMembersById(crewMembers);
  const audienceIds = listPlanAudienceIds(event, crewMembers);

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      <PlanHeader
        event={event}
        crewMembersById={crewMembersById}
        editButton={
          <EditPlanButton
            eventId={event.id}
            initialForm={buildPlanFormFromEvent(event)}
            crewMembers={crewMembers}
            lockedInviteeIds={listLockedInviteeIds(event.createdBy, friend.id)}
          />
        }
      />
      <div className="mt-2 flex flex-col gap-4">
        <RsvpSection eventId={event.id} savedStatus={findRsvpStatus(event, friend.id)} />
        <WhosComing
          rsvpGroups={groupRsvpsByStatus(event, audienceIds)}
          audienceCount={audienceIds.length}
          crewMembersById={crewMembersById}
        />
        {event.notes && <PlanNotes notes={event.notes} />}
        <PlanHistory entries={historyEntries} crewMembersById={crewMembersById} />
        <DeletePlanButton eventId={event.id} title={event.title} type={event.type} />
      </div>
    </div>
  );
}
