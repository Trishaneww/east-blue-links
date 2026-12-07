import { InviteHeadline } from "@/components/invite-headline";
import { SubmitButton } from "@/components/submit-button";
import { WelcomeScreen } from "@/components/welcome-screen";
import type { CrewMember } from "@/lib/crew";

interface JoinInviteProps {
  owner: CrewMember;
  crewSize: number;
  signIn: () => Promise<void>;
}

export function JoinInvite({ owner, crewSize, signIn }: JoinInviteProps) {
  return (
    <WelcomeScreen>
      <InviteHeadline owner={owner} crewSize={crewSize} />
      <form action={signIn} className="mt-auto pt-8">
        <SubmitButton size="lg" className="h-12 w-full text-body">
          Get started
        </SubmitButton>
      </form>
      <p className="mt-3 text-center text-caption text-ink-muted">Takes about a minute. No password needed.</p>
    </WelcomeScreen>
  );
}
