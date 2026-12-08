import Image from 'next/image';

import { FriendAvatar } from '@/components/friend-avatar';
import { findCrewMemberAvatarId, formatCrewMemberName, type CrewMember } from '@/lib/crew';
import type { Photo } from '@/lib/photos';
import { cn } from '@/lib/utils';

interface PhotoTileProps {
  photo: Photo;
  crewMembersById: Map<string, CrewMember>;
  sizes: string;
  className?: string;
}

export function PhotoTile({ photo, crewMembersById, sizes, className }: PhotoTileProps) {
  const uploaderName = formatCrewMemberName(crewMembersById, photo.uploadedBy);

  return (
    <a
      href={photo.url}
      target="_blank"
      rel="noreferrer"
      className={cn('group relative block overflow-hidden rounded-xl bg-panel', className)}
    >
      <Image
        src={photo.url}
        alt={`Photo from ${uploaderName}`}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-300 group-hover:scale-103"
      />
      <FriendAvatar
        friendId={photo.uploadedBy}
        name={uploaderName}
        avatarId={findCrewMemberAvatarId(crewMembersById, photo.uploadedBy)}
        size="xs"
        hasRing
        className="absolute bottom-1.5 left-1.5"
      />
    </a>
  );
}
