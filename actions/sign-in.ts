"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { findFriendByToken } from "@/lib/friends";
import { buildSessionCookieValue, SESSION_COOKIE_NAME, SESSION_EXPIRES_AT } from "@/lib/session";

const tokenSchema = z.string().min(1).max(256);

export async function completeSignIn(token: string) {
  const parsedToken = tokenSchema.safeParse(token);
  const friend = parsedToken.success ? findFriendByToken(parsedToken.data) : undefined;
  if (!friend) redirect("/ask-for-your-link");

  (await cookies()).set(SESSION_COOKIE_NAME, buildSessionCookieValue(friend.id, friend.tokenVersion), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: SESSION_EXPIRES_AT,
  });

  redirect("/");
}
