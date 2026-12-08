import { notFound } from "next/navigation";
import { z } from "zod";

import { DeletePlanButton } from "@/components/plans/delete-plan-button";
import { EditPlanButton } from "@/components/plans/edit-plan-button";
import { PlanHeader } from "@/components/plans/plan-header";
import { PlanHistory } from "@/components/plans/plan-history";
import { PlanNotes } from "@/components/plans/plan-notes";
import { PlanPhotos } from "@/components/plans/plan-photos";
import { RsvpConfirmationToast } from "@/components/plans/rsvp-confirmation-toast";
import { RsvpSection } from "@/components/plans/rsvp-section";
import { WhosComing } from "@/components/plans/whos-coming";
import { ACTIVITY_FEED_LIMIT } from "@/constants/activity";
import { listActivityEntries } from "@/lib/activity";
import { buildCrewMembersById, listCrewMembers } from "@/lib/crew";
import { requireCurrentFriend } from "@/lib/current-friend";
import { findVisibleEvent } from "@/lib/events";
import { listPlanPhotos } from "@/lib/photos";
import { buildPlanFormFromEvent, listLockedInviteeIds } from "@/lib/plan-form";
import { findRsvpStatus, groupRsvpsByStatus, listPlanAudienceIds } from "@/lib/rsvps";
import { rsvpStatusParamSchema } from "@/lib/validation";

export default async function PlanPage({ params, searchParams }: PageProps<"/plans/[id]">) {
  const friend = await requireCurrentFriend();
  const eventIdParse = z.uuid().safeParse((await params).id);
  if (!eventIdParse.success) notFound();
  const eventId = eventIdParse.data;

  const [event, crewMembers, historyEntries, planPhotos] = await Promise.all([
    findVisibleEvent(friend.id, eventId),
    listCrewMembers(),
    listActivityEntries(friend.id, { eventId, limit: ACTIVITY_FEED_LIMIT }),
    listPlanPhotos(eventId),
  ]);
  if (!event) notFound();
  const crewMembersById = buildCrewMembersById(crewMembers);
  const answeredStatus = rsvpStatusParamSchema.parse((await searchParams).rsvp ?? null);
  const audienceIds = listPlanAudienceIds(event, crewMembers);

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 lg:max-w-5xl">
      <RsvpConfirmationToast answeredStatus={answeredStatus} />
      <PlanHeader
        event={event}
        crewMembersById={crewMembersById}
        actionButtons={
          <>
            <EditPlanButton
              eventId={event.id}
              initialForm={buildPlanFormFromEvent(event)}
              crewMembers={crewMembers}
              lockedInviteeIds={listLockedInviteeIds(event.createdBy, friend.id)}
            />
            <DeletePlanButton eventId={event.id} title={event.title} type={event.type} />
          </>
        }
      />
      {/* On phones both columns dissolve into one list, and the order classes put Who's coming second. */}
      <div className="mt-2 flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-6">
        <div className="contents lg:flex lg:flex-col lg:gap-4">
          {event.createdBy !== friend.id && (
            <div className="order-1">
              <RsvpSection eventId={event.id} savedStatus={findRsvpStatus(event, friend.id)} />
            </div>
          )}
          {event.notes && (
            <div className="order-3">
              <PlanNotes notes={event.notes} />
            </div>
          )}
          <div className="order-4">
            <PlanPhotos eventId={event.id} currentFriendId={friend.id} planPhotos={planPhotos} crewMembersById={crewMembersById} />
          </div>
          <div className="order-5">
            <PlanHistory entries={historyEntries} crewMembersById={crewMembersById} />
          </div>
        </div>
        <aside className="order-2 lg:sticky lg:top-6">
          <WhosComing
            rsvpGroups={groupRsvpsByStatus(event, audienceIds)}
            audienceCount={audienceIds.length}
            crewMembersById={crewMembersById}
          />
        </aside>
      </div>
    </div>
  );
}
