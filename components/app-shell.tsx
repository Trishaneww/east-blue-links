import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { AppSidebar } from "@/components/app-sidebar";
import { AutoRefresh } from "@/components/auto-refresh";
import { BottomTabs } from "@/components/bottom-tabs";
import { ChartRose } from "@/components/chart-rose";
import { EastBlueLogo } from "@/components/east-blue-logo";
import { FriendAvatar } from "@/components/friend-avatar";
import { ProfileSheet } from "@/components/profile-sheet";
import { findCrewMember, listCrewMembers } from "@/lib/crew";
import { requireCurrentFriend } from "@/lib/current-friend";
import { listVisibleTrips } from "@/lib/events";
import { loadProfileSettings } from "@/lib/profile-settings";

export async function AppShell({ children }: { children: ReactNode }) {
  const friend = await requireCurrentFriend();
  const [crewMembers, trips] = await Promise.all([listCrewMembers(), listVisibleTrips(friend.id)]);
  const currentCrewMember = findCrewMember(crewMembers, friend.id);
  if (!currentCrewMember.hasOnboarded) redirect("/onboarding");
  const profileSettings = await loadProfileSettings(friend, crewMembers);

  return (
    <div className="flex min-h-dvh">
      <AutoRefresh />
      <AppSidebar currentCrewMember={currentCrewMember} crewMembers={crewMembers} trips={trips} profileSettings={profileSettings} />
      <main className="relative isolate min-w-0 grow px-5 pt-14 pb-28 lg:px-10 lg:pt-5 lg:pb-12">
        <ChartRose type="phone" />
        <header className="mb-[18px] flex items-center justify-between lg:hidden">
          <Link href="/">
            <EastBlueLogo />
          </Link>
          <ProfileSheet settings={profileSettings}>
            <button type="button" aria-label="Your profile" className="rounded-full">
              <FriendAvatar
                friendId={currentCrewMember.id}
                name={currentCrewMember.name}
                avatarId={currentCrewMember.avatarId}
                size="md"
              />
            </button>
          </ProfileSheet>
        </header>
        <div className="relative mx-auto max-w-[1180px]">
          <ChartRose type="laptop" />
          {children}
        </div>
      </main>
      <BottomTabs />
    </div>
  );
}
