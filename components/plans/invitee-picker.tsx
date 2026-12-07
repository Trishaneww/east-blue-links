import { FriendAvatar } from '@/components/friend-avatar';
import { Toggle } from '@/components/ui/toggle';
import type { CrewMember } from '@/lib/crew';

interface InviteePickerProps {
  crewMembers: CrewMember[];
  invitedFriendIds: string[];
  lockedInviteeIds: string[];
  onToggle: (friendId: string) => void;
}

export function InviteePicker({
  crewMembers,
  invitedFriendIds,
  lockedInviteeIds,
  onToggle,
}: InviteePickerProps) {
  return (
    <div className="mt-3">
      <p className="text-caption text-ink-muted">
        Only the people you pick can see it, answer it or change it.
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {crewMembers.map((crewMember) => {
          const isLocked = lockedInviteeIds.includes(crewMember.id);
          return (
            <Toggle
              key={crewMember.id}
              variant="outline"
              pressed={isLocked || invitedFriendIds.includes(crewMember.id)}
              disabled={isLocked}
              onPressedChange={() => onToggle(crewMember.id)}
              className="h-9 rounded-full py-1 pr-3 pl-1 data-[state=on]:border-brand-faded data-[state=on]:bg-brand-soft data-[state=on]:text-brand-text disabled:opacity-100"
            >
              <FriendAvatar
                friendId={crewMember.id}
                name={crewMember.name}
                avatarId={crewMember.avatarId}
                size="sm"
              />
              {crewMember.name}
            </Toggle>
          );
        })}
      </div>
    </div>
  );
}
