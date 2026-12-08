"use server";

import { redirect } from "next/navigation";

import { findFriendByToken } from "@/lib/friends";
import { startSession } from "@/lib/session";
import { personalTokenSchema } from "@/lib/validation";

export async function completeSignIn(token: string) {
  const parsedToken = personalTokenSchema.safeParse(token);
  const friend = parsedToken.success ? findFriendByToken(parsedToken.data) : undefined;
  if (!friend) redirect("/ask-for-your-link");

  await startSession(friend.id, friend.tokenVersion);

  redirect("/");
}
