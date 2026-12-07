import { FriendAvatar } from "@/components/friend-avatar";
import { ProgressDots } from "@/components/onboarding/progress-dots";
import { CALENDAR_END_DATE, CALENDAR_START_DATE } from "@/constants/calendar";
import type { CrewMember } from "@/lib/crew";
import { formatCount, formatMonthDay } from "@/lib/formatters";

interface InviteHeadlineProps {
  owner: CrewMember;
  crewSize: number;
}

export function InviteHeadline({ owner, crewSize }: InviteHeadlineProps) {
  return (
    <>
      <div className="mt-5 flex items-center justify-between lg:mt-0">
        <span className="inline-flex items-center gap-2 rounded-full border border-border py-1 pr-3 pl-1">
          <FriendAvatar friendId={owner.id} name={owner.name} avatarId={owner.avatarId} hasRing />
          <span className="text-label font-medium text-ink-secondary">{owner.name} invited you</span>
        </span>
        <ProgressDots activeStepIndex={0} />
      </div>
      <h1 className="mt-4 text-headline leading-tight text-ink">
        Welcome to the East Blue.{" "}
        <span className="text-headline-grey">
          Where all {formatCount(crewSize)} of us started. One shared calendar for {formatMonthDay(CALENDAR_START_DATE)}{" "}
          to {formatMonthDay(CALENDAR_END_DATE)}.
        </span>
      </h1>
    </>
  );
}
