import Image from 'next/image';

import { FriendAvatar } from '@/components/friend-avatar';
import { DeletePhotoButton } from '@/components/photos/delete-photo-button';
import { findCrewMemberAvatarId, formatCrewMemberName, type CrewMember } from '@/lib/crew';
import type { Photo } from '@/lib/photos';
import { cn } from '@/lib/utils';

interface PhotoTileProps {
  photo: Photo;
  currentFriendId: string;
  crewMembersById: Map<string, CrewMember>;
  sizes: string;
  className?: string;
}

export function PhotoTile({ photo, currentFriendId, crewMembersById, sizes, className }: PhotoTileProps) {
  const uploaderName = formatCrewMemberName(crewMembersById, photo.uploadedBy);

  return (
    <div className={cn('group relative overflow-hidden rounded-xl bg-panel', className)}>
      <a href={photo.url} target="_blank" rel="noreferrer" className="absolute inset-0">
        <Image
          src={photo.url}
          alt={`Photo from ${uploaderName}`}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-300 group-hover:scale-103"
        />
      </a>
      <FriendAvatar
        friendId={photo.uploadedBy}
        name={uploaderName}
        avatarId={findCrewMemberAvatarId(crewMembersById, photo.uploadedBy)}
        size="xs"
        hasRing
        className="pointer-events-none absolute bottom-1.5 left-1.5"
      />
      {photo.uploadedBy === currentFriendId && (
        <DeletePhotoButton photoId={photo.id} className="absolute top-1.5 right-1.5" />
      )}
    </div>
  );
}
