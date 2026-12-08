import { CrewLinkRow } from "@/components/crew-link-row";
import { getFriends } from "@/lib/friends";
import { requireOwner } from "@/lib/current-friend";
import { listCrewMembers } from "@/lib/crew";
import { buildJoinUrl } from "@/lib/friends";

export default async function AdminPage() {
  await requireOwner();
  const crewMembers = await listCrewMembers();
  const joinUrlsByFriendId = new Map(getFriends().map((friend) => [friend.id, buildJoinUrl(friend)]));

  return (
    <>
      <h1 className="text-headline leading-tight text-ink lg:mt-12">
        Links. <span className="text-headline-grey">Send each friend their own by iMessage.</span>
      </h1>
      <ul className="mt-6 max-w-2xl divide-y divide-divider rounded-xl border border-border bg-background">
        {crewMembers.map((crewMember) => (
          <CrewLinkRow
            key={crewMember.id}
            crewMember={crewMember}
            joinUrl={joinUrlsByFriendId.get(crewMember.id)!}
          />
        ))}
      </ul>
    </>
  );
}
