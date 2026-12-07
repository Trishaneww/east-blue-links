import "server-only";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";

import { findFriendBySessionCookie } from "@/lib/friends";
import { SESSION_COOKIE_NAME } from "@/lib/session";

export const getCurrentFriend = cache(async () => {
  // The session expiry check reads the clock, so it must run per request and never inside a prefetch.
  await connection();
  const cookieValue = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  return findFriendBySessionCookie(cookieValue) ?? null;
});

export async function requireCurrentFriend() {
  const friend = await getCurrentFriend();
  if (!friend) redirect("/ask-for-your-link");
  return friend;
}

export async function requireOwner() {
  const friend = await requireCurrentFriend();
  if (!friend.isOwner) notFound();
  return friend;
}
