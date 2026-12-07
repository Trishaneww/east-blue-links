import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { completeSignIn } from '@/actions/sign-in';
import { AskForYourLink } from '@/components/ask-for-your-link';
import { JoinInvite } from '@/components/join-invite';
import { findCrewOwner, listCrewMembers } from '@/lib/crew';
import { getCurrentFriend } from '@/lib/current-friend';
import { findFriendByToken } from '@/lib/friends';

export const instant = false;
export const metadata: Metadata = {
  referrer: 'no-referrer',
};

export default async function JoinPage({ params }: PageProps<'/join/[token]'>) {
  const { token } = await params;
  if (await getCurrentFriend()) redirect('/');

  if (!findFriendByToken(token)) return <AskForYourLink />;

  const crewMembers = await listCrewMembers();
  return (
    <JoinInvite
      owner={findCrewOwner(crewMembers)}
      crewSize={crewMembers.length}
      signIn={completeSignIn.bind(null, token)}
    />
  );
}
