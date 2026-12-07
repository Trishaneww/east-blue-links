import Link from "next/link";
import type { ReactNode } from "react";

import { AppSidebar } from "@/components/app-sidebar";
import { BottomTabs } from "@/components/bottom-tabs";
import { EastBlueLogo } from "@/components/east-blue-logo";
import { FriendAvatar } from "@/components/friend-avatar";
import { requireCurrentFriend } from "@/lib/current-friend";
import { findCrewMember, listCrewMembers } from "@/lib/crew";

export async function AppShell({ children }: { children: ReactNode }) {
  const friend = await requireCurrentFriend();
  const crewMembers = await listCrewMembers();
  const currentCrewMember = findCrewMember(crewMembers, friend.id);

  return (
    <div className="flex min-h-dvh">
      <AppSidebar currentCrewMember={currentCrewMember} crewMembers={crewMembers} />
      <main className="min-w-0 grow px-5 pt-14 pb-28 lg:px-10 lg:pt-5 lg:pb-12">
        <header className="mb-[18px] flex items-center justify-between lg:hidden">
          <Link href="/">
            <EastBlueLogo />
          </Link>
          <FriendAvatar
            friendId={currentCrewMember.id}
            name={currentCrewMember.name}
            avatarId={currentCrewMember.avatarId}
            size="md"
          />
        </header>
        <div className="mx-auto max-w-[1180px]">{children}</div>
      </main>
      <BottomTabs />
    </div>
  );
}
