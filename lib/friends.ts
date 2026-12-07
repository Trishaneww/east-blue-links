import "server-only";
import { z } from "zod";

import { isMatchingSecret } from "@/lib/secure-compare";
import { parseSessionCookieValue } from "@/lib/session";

const friendSchema = z.object({
  id: z.string().regex(/^[a-z]+$/),
  name: z.string().min(1),
  token: z.string().min(32),
  tokenVersion: z.number().int().positive(),
  email: z.email(),
  isOwner: z.boolean().default(false),
});

const friendsSchema = z
  .array(friendSchema)
  .min(1)
  .refine((friends) => new Set(friends.map((friend) => friend.id)).size === friends.length, "Friend ids must be unique")
  .refine((friends) => new Set(friends.map((friend) => friend.token)).size === friends.length, "Tokens must be unique")
  .refine((friends) => friends.filter((friend) => friend.isOwner).length === 1, "Exactly one friend must be the owner");

export type Friend = z.infer<typeof friendSchema>;
let cachedFriends: Friend[] | undefined;

export function getFriends(): Friend[] {
  if (!cachedFriends) {
    const rawFriends = process.env.FRIENDS;
    if (!rawFriends) throw new Error("FRIENDS is not set");
    cachedFriends = friendsSchema.parse(JSON.parse(rawFriends));
  }
  return cachedFriends;
}

export function findFriendById(friendId: string) {
  return getFriends().find((friend) => friend.id === friendId);
}

export function findFriendByToken(token: string) {
  return getFriends().find((friend) => isMatchingSecret(token, friend.token));
}

export function findFriendBySessionCookie(cookieValue: string | undefined) {
  const session = cookieValue ? parseSessionCookieValue(cookieValue) : null;
  if (!session) return undefined;

  const friend = findFriendById(session.friendId);
  // A bumped tokenVersion in FRIENDS revokes every cookie issued for the leaked link.
  return friend?.tokenVersion === session.tokenVersion ? friend : undefined;
}

export function buildJoinUrl(friend: Friend) {
  const appUrl = process.env.APP_URL;
  if (!appUrl) throw new Error("APP_URL is not set");
  return new URL(`/join/${friend.token}`, appUrl).toString();
}
