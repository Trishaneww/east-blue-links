import { FriendAvatar } from '@/components/friend-avatar';
import {
  findCrewMemberAvatarId,
  formatCrewMemberName,
  type CrewMember,
} from '@/lib/crew';

interface FriendAvatarStackProps {
  friendIds: string[];
  crewMembersById: Map<string, CrewMember>;
  label: string;
}

export function FriendAvatarStack({
  friendIds,
  crewMembersById,
  label,
}: FriendAvatarStackProps) {
  if (friendIds.length === 0) return null;
  return (
    <div aria-label={label} className="flex shrink-0">
      {friendIds.map((friendId) => (
        <FriendAvatar
          key={friendId}
          friendId={friendId}
          name={formatCrewMemberName(crewMembersById, friendId)}
          avatarId={findCrewMemberAvatarId(crewMembersById, friendId)}
          size="xs"
          hasRing
          className="not-first:-ml-2"
        />
      ))}
    </div>
  );
}
