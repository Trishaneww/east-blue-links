import "server-only";
import { eq } from "drizzle-orm";

import type { AvatarId } from "@/constants/avatars";
import { db } from "@/db/client";
import { profiles } from "@/db/schema";
import { listCrewMembers, type CrewMember } from "@/lib/crew";

export interface AvatarClaim {
  avatarId: AvatarId;
  friendId: string;
  friendName: string;
}

export async function findProfile(friendId: string) {
  const [profile] = await db.select().from(profiles).where(eq(profiles.friendId, friendId));
  return profile ?? null;
}

export async function listAvatarClaims() {
  return buildAvatarClaims(await listCrewMembers());
}

export function buildAvatarClaims(crewMembers: CrewMember[]): AvatarClaim[] {
  return crewMembers.flatMap((member) =>
    member.avatarId ? [{ avatarId: member.avatarId, friendId: member.id, friendName: member.name }] : [],
  );
}
