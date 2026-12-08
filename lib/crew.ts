import 'server-only';
import { cache } from 'react';

import type { AvatarId } from '@/constants/avatars';
import { db } from '@/db/client';
import { profiles } from '@/db/schema';
import { getFriends } from '@/lib/friends';

export interface CrewMember {
  id: string;
  name: string;
  isOwner: boolean;
  avatarId: AvatarId | null;
  homeFrom: string | null;
  homeTo: string | null;
  hasOnboarded: boolean;
  hasEmailOptIn: boolean;
}

export const listCrewMembers = cache(async (): Promise<CrewMember[]> => {
  const profileRows = await db.select().from(profiles);
  const profilesByFriendId = new Map(
    profileRows.map((profile) => [profile.friendId, profile]),
  );

  return getFriends().map((friend) => {
    const profile = profilesByFriendId.get(friend.id);
    return {
      id: friend.id,
      name: friend.name,
      isOwner: friend.isOwner,
      avatarId: profile?.avatarId ?? null,
      homeFrom: profile?.homeFrom ?? null,
      homeTo: profile?.homeTo ?? null,
      hasOnboarded: Boolean(profile?.onboardedAt),
      hasEmailOptIn: profile?.hasEmailOptIn ?? true,
    };
  });
});

export function buildCrewMembersById(crewMembers: CrewMember[]) {
  return new Map(crewMembers.map((crewMember) => [crewMember.id, crewMember]));
}

export function formatCrewMemberName(
  crewMembersById: Map<string, CrewMember>,
  friendId: string,
) {
  return crewMembersById.get(friendId)?.name ?? 'someone';
}

export function findCrewMemberAvatarId(
  crewMembersById: Map<string, CrewMember>,
  friendId: string,
) {
  return crewMembersById.get(friendId)?.avatarId ?? null;
}

export function findCrewMember(crewMembers: CrewMember[], friendId: string) {
  const crewMember = crewMembers.find((member) => member.id === friendId);
  if (!crewMember) throw new Error(`No crew member with id ${friendId}`);
  return crewMember;
}

export function findCrewOwner(crewMembers: CrewMember[]) {
  const owner = crewMembers.find((member) => member.isOwner);
  if (!owner) throw new Error('The crew has no owner');
  return owner;
}
