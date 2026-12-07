import { redirect } from "next/navigation";

import { OnboardingFlow } from "@/components/onboarding/onboarding-flow";
import { listBusyDates } from "@/lib/availability";
import { findCrewOwner, listCrewMembers } from "@/lib/crew";
import { requireCurrentFriend } from "@/lib/current-friend";
import { buildProfileForm } from "@/lib/profile-settings";
import { buildAvatarClaims, findProfile } from "@/lib/profiles";

export const instant = false;

export default async function OnboardingPage() {
  const friend = await requireCurrentFriend();
  const [profile, crewMembers, busyDates] = await Promise.all([
    findProfile(friend.id),
    listCrewMembers(),
    listBusyDates(friend.id),
  ]);
  if (profile?.onboardedAt) redirect("/");

  return (
    <OnboardingFlow
      currentFriend={{ id: friend.id, name: friend.name, email: friend.email }}
      owner={findCrewOwner(crewMembers)}
      crewSize={crewMembers.length}
      initialAvatarClaims={buildAvatarClaims(crewMembers)}
      initialForm={{ ...buildProfileForm(profile), busyDates }}
    />
  );
}
