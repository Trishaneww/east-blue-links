import { AVATAR_OPTIONS_BY_ID, type AvatarId } from "@/constants/avatars";

export function findAvatarOption(avatarId: AvatarId | null) {
  return avatarId ? AVATAR_OPTIONS_BY_ID.get(avatarId) : undefined;
}

export function formatAvatarTakenMessage(avatarId: AvatarId, takenByName: string) {
  return `${findAvatarOption(avatarId)?.name} was just claimed by ${takenByName}, pick another`;
}
