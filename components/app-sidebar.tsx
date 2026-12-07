'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { EastBlueLogo } from '@/components/east-blue-logo';
import { FriendAvatar } from '@/components/friend-avatar';
import { ProfileSheet } from '@/components/profile-sheet';
import { SidebarTrips, type SidebarTrip } from '@/components/sidebar-trips';
import { NAVIGATION_ITEMS } from '@/constants/navigation';
import type { CrewMember } from '@/lib/crew';
import { formatMonthDay } from '@/lib/formatters';
import { isActivePath } from '@/lib/navigation';
import type { ProfileSettings } from '@/lib/profile-settings';
import { cn } from '@/lib/utils';

interface AppSidebarProps {
  currentCrewMember: CrewMember;
  crewMembers: CrewMember[];
  trips: SidebarTrip[];
  profileSettings: ProfileSettings;
}

export function AppSidebar({
  currentCrewMember,
  crewMembers,
  trips,
  profileSettings,
}: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-dvh w-62 shrink-0 flex-col gap-7 border-r border-divider px-4 py-5 lg:flex">
      <Link href="/" className="px-2 py-1.5">
        <EastBlueLogo />
      </Link>

      <nav className="flex flex-col gap-0.5">
        {NAVIGATION_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = isActivePath(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex h-[34px] items-center gap-3 rounded-md px-2 text-sm hover:bg-panel',
                isActive ? 'font-medium text-brand' : 'text-ink',
              )}
            >
              <Icon className="size-[18px]" strokeWidth={1.6} />
              {label}
            </Link>
          );
        })}
      </nav>

      <SidebarTrips trips={trips} />

      <section>
        <h2 className="mb-1.5 ml-2 text-label font-medium tracking-normal text-ink-muted">
          The crew · home from
        </h2>
        {crewMembers.map((crewMember) => (
          <div
            key={crewMember.id}
            className="flex items-center gap-2.5 px-2 py-[5px]"
          >
            <FriendAvatar
              friendId={crewMember.id}
              name={crewMember.name}
              avatarId={crewMember.avatarId}
              size="xs"
            />
            <span className="grow text-sm font-medium text-ink">
              {crewMember.name}
            </span>
            {crewMember.homeFrom && (
              <span className="text-caption text-ink-muted tabular-nums">
                {formatMonthDay(crewMember.homeFrom)}
              </span>
            )}
          </div>
        ))}
      </section>

      <ProfileSheet settings={profileSettings}>
        <button
          type="button"
          className="mt-auto flex items-center gap-2.5 border-t border-divider pt-3.5 pl-2 text-left"
        >
          <FriendAvatar
            friendId={currentCrewMember.id}
            name={currentCrewMember.name}
            avatarId={currentCrewMember.avatarId}
          />
          <span className="text-label text-ink-secondary">
            Signed in as{' '}
            <span className="font-medium text-ink">
              {currentCrewMember.name}
            </span>
          </span>
        </button>
      </ProfileSheet>
    </aside>
  );
}
