import { AvatarChoice } from '@/components/avatar-choice';
import {
  AVATAR_OPTIONS,
  type AvatarId,
  type AvatarOption,
} from '@/constants/avatars';
import type { AvatarClaim } from '@/lib/profiles';

interface AvatarPickerProps {
  currentFriendId: string;
  pickedAvatarId: AvatarId | null;
  avatarClaims: AvatarClaim[];
  onPick: (avatar: AvatarOption) => void;
}

export function AvatarPicker({
  currentFriendId,
  pickedAvatarId,
  avatarClaims,
  onPick,
}: AvatarPickerProps) {
  const claimsByAvatarId = new Map(
    avatarClaims.map((claim) => [claim.avatarId, claim]),
  );

  return (
    <div className="grid grid-cols-4 gap-x-1.5 gap-y-3">
      {AVATAR_OPTIONS.map((avatar) => {
        const claim = claimsByAvatarId.get(avatar.id);
        const isClaimedBySomeoneElse =
          claim && claim.friendId !== currentFriendId;
        return (
          <AvatarChoice
            key={avatar.id}
            avatar={avatar}
            isPicked={avatar.id === pickedAvatarId}
            takenByName={isClaimedBySomeoneElse ? claim.friendName : null}
            onPick={onPick}
          />
        );
      })}
    </div>
  );
}
