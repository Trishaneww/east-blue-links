import { FriendAvatar } from "@/components/friend-avatar";
import { SubmitButton } from "@/components/submit-button";
import { WelcomeScreen } from "@/components/welcome-screen";
import { CALENDAR_END_DATE, CALENDAR_START_DATE } from "@/constants/calendar";
import type { CrewMember } from "@/lib/crew";
import { formatCount, formatMonthDay } from "@/lib/formatters";

interface JoinInviteProps {
  owner: CrewMember;
  crewSize: number;
  signIn: () => Promise<void>;
}

export function JoinInvite({ owner, crewSize, signIn }: JoinInviteProps) {
  return (
    <WelcomeScreen>
      <span className="mt-5 inline-flex items-center gap-2 self-start rounded-full border border-border py-1 pr-3 pl-1">
        <FriendAvatar friendId={owner.id} name={owner.name} avatarId={owner.avatarId} hasRing />
        <span className="text-label font-medium text-ink-secondary">{owner.name} invited you</span>
      </span>
      <h1 className="mt-4 text-headline leading-tight text-ink">
        Welcome to the East Blue.{" "}
        <span className="text-headline-grey">
          Where all {formatCount(crewSize)} of us started. One shared calendar for {formatMonthDay(CALENDAR_START_DATE)}{" "}
          to {formatMonthDay(CALENDAR_END_DATE)}.
        </span>
      </h1>
      <form action={signIn} className="mt-auto pt-8">
        <SubmitButton size="lg" className="h-12 w-full text-body">
          Get started
        </SubmitButton>
      </form>
      <p className="mt-3 text-center text-caption text-ink-muted">Takes about a minute. No password needed.</p>
    </WelcomeScreen>
  );
}
