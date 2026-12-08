import "server-only";
import { createHmac } from "node:crypto";
import { cookies } from "next/headers";
import { z } from "zod";

import { isMatchingSecret } from "@/lib/secure-compare";

export const SESSION_COOKIE_NAME = "ebl_session";
export const SESSION_EXPIRES_AT = new Date("2027-03-01T05:00:00Z");

const sessionSchema = z.object({
  friendId: z.string(),
  tokenVersion: z.number().int(),
  expiresAt: z.number().int(),
});

export type Session = z.infer<typeof sessionSchema>;

export async function startSession(friendId: string, tokenVersion: number) {
  (await cookies()).set(SESSION_COOKIE_NAME, buildSessionCookieValue(friendId, tokenVersion), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: SESSION_EXPIRES_AT,
  });
}

export function buildSessionCookieValue(friendId: string, tokenVersion: number) {
  const session: Session = { friendId, tokenVersion, expiresAt: SESSION_EXPIRES_AT.getTime() };
  const encodedSession = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${encodedSession}.${signValue(encodedSession)}`;
}

export function parseSessionCookieValue(cookieValue: string): Session | null {
  const [encodedSession, signature] = cookieValue.split(".");
  if (!encodedSession || !signature) return null;
  if (!isMatchingSecret(signature, signValue(encodedSession))) return null;

  try {
    const session = sessionSchema.parse(JSON.parse(Buffer.from(encodedSession, "base64url").toString()));
    return session.expiresAt > Date.now() ? session : null;
  } catch {
    return null;
  }
}

function signValue(value: string) {
  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret || sessionSecret.length < 32) throw new Error("SESSION_SECRET must be at least 32 characters");
  return createHmac("sha256", sessionSecret).update(value).digest("base64url");
}
