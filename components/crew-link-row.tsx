import { CopyLinkButton } from "@/components/copy-link-button";
import { FriendAvatar } from "@/components/friend-avatar";
import type { CrewMember } from "@/lib/crew";

interface CrewLinkRowProps {
  crewMember: CrewMember;
  joinUrl: string;
}

export function CrewLinkRow({ crewMember, joinUrl }: CrewLinkRowProps) {
  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <FriendAvatar friendId={crewMember.id} name={crewMember.name} avatarId={crewMember.avatarId} size="md" />
      <div className="grow">
        <p className="text-body font-medium text-ink">{crewMember.name}</p>
        <p className="text-label text-ink-muted">{crewMember.hasOnboarded ? "Onboarded" : "Not onboarded yet"}</p>
      </div>
      <CopyLinkButton joinUrl={joinUrl} friendName={crewMember.name} />
    </li>
  );
}
