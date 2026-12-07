import { getImageProps } from "next/image";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AVATAR_SIZES, type AvatarSize } from "@/constants/avatar-sizes";
import type { AvatarId } from "@/constants/avatars";
import { DEFAULT_FRIEND_COLOR, FRIEND_COLORS } from "@/constants/friend-colors";
import { findAvatarOption } from "@/lib/avatars";
import { formatInitial } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface FriendAvatarProps {
  friendId: string;
  name: string;
  avatarId: AvatarId | null;
  size?: AvatarSize;
  hasRing?: boolean;
  className?: string;
}

export function FriendAvatar({ friendId, name, avatarId, size = "sm", hasRing = false, className }: FriendAvatarProps) {
  const { pixels, className: sizeClassName } = AVATAR_SIZES[size];
  const avatarOption = findAvatarOption(avatarId);
  const imageProps = avatarOption
    ? getImageProps({ src: avatarOption.imagePath, alt: name, width: pixels, height: pixels }).props
    : null;

  return (
    <Avatar
      title={name}
      className={cn(sizeClassName, "after:hidden", hasRing && "ring-2 ring-background", className)}
    >
      {imageProps && <AvatarImage {...imageProps} />}
      <AvatarFallback
        className="font-medium text-white"
        style={{ backgroundColor: FRIEND_COLORS[friendId] ?? DEFAULT_FRIEND_COLOR }}
      >
        {formatInitial(name)}
      </AvatarFallback>
    </Avatar>
  );
}
