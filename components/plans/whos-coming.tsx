import { FriendAvatar } from '@/components/friend-avatar';
import {
  RSVP_GROUP_LABEL_CLASS_NAMES,
  RSVP_GROUP_LABELS,
  RSVP_GROUPS,
} from '@/constants/rsvps';
import {
  findCrewMemberAvatarId,
  formatCrewMemberName,
  type CrewMember,
} from '@/lib/crew';
import type { RsvpGroups } from '@/lib/rsvps';
import { cn } from '@/lib/utils';

interface WhosComingProps {
  rsvpGroups: RsvpGroups;
  audienceCount: number;
  crewMembersById: Map<string, CrewMember>;
}

export function WhosComing({
  rsvpGroups,
  audienceCount,
  crewMembersById,
}: WhosComingProps) {
  return (
    <section className="rounded-xl border border-border bg-background p-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-body font-medium tracking-normal text-ink">
          Who’s coming
        </h2>
        <span className="text-[13px] text-ink-muted tabular-nums">
          {rsvpGroups.in.length} of {audienceCount}
        </span>
      </div>
      {RSVP_GROUPS.filter((group) => rsvpGroups[group].length > 0).map(
        (group) => (
          <div key={group}>
            <h3
              className={cn(
                'mt-3.5 mb-2 text-xs font-medium',
                RSVP_GROUP_LABEL_CLASS_NAMES[group],
              )}
            >
              {RSVP_GROUP_LABELS[group]}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {rsvpGroups[group].map((friendId) => {
                const name = formatCrewMemberName(crewMembersById, friendId);
                return (
                  <li
                    key={friendId}
                    className="flex items-center gap-1.5 rounded-full bg-panel py-1 pr-2.5 pl-1 text-[13px] font-medium text-ink"
                  >
                    <FriendAvatar
                      friendId={friendId}
                      name={name}
                      avatarId={findCrewMemberAvatarId(crewMembersById, friendId)}
                      size="xs"
                    />
                    {name}
                  </li>
                );
              })}
            </ul>
          </div>
        ),
      )}
    </section>
  );
}
