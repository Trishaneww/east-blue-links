import "server-only";

import type { AvatarId } from "@/constants/avatars";
import { DEFAULT_HOME_FROM, DEFAULT_HOME_TO } from "@/constants/onboarding";
import type { profiles } from "@/db/schema";
import type { CrewMember } from "@/lib/crew";
import type { Friend } from "@/lib/friends";
import { buildAvatarClaims, findProfile, type AvatarClaim } from "@/lib/profiles";

export interface ProfileForm {
  homeFrom: string;
  homeTo: string;
  comingFrom: string;
  avatarId: AvatarId | null;
  hasEmailOptIn: boolean;
}

export interface ProfileSettings {
  friendId: string;
  email: string;
  profileForm: ProfileForm;
  avatarClaims: AvatarClaim[];
}

export async function loadProfileSettings(friend: Friend, crewMembers: CrewMember[]): Promise<ProfileSettings> {
  return {
    friendId: friend.id,
    email: friend.email,
    profileForm: buildProfileForm(await findProfile(friend.id)),
    avatarClaims: buildAvatarClaims(crewMembers),
  };
}

export function buildProfileForm(profile: typeof profiles.$inferSelect | null): ProfileForm {
  return {
    homeFrom: profile?.homeFrom ?? DEFAULT_HOME_FROM,
    homeTo: profile?.homeTo ?? DEFAULT_HOME_TO,
    comingFrom: profile?.comingFrom ?? "",
    avatarId: profile?.avatarId ?? null,
    hasEmailOptIn: profile?.hasEmailOptIn ?? true,
  };
}
