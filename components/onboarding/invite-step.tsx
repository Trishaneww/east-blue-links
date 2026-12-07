import { InviteHeadline } from "@/components/invite-headline";
import type { CrewMember } from "@/lib/crew";

interface InviteStepProps {
  owner: CrewMember;
  crewSize: number;
}

export function InviteStep({ owner, crewSize }: InviteStepProps) {
  return <InviteHeadline owner={owner} crewSize={crewSize} />;
}
