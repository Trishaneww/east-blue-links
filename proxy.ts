import { NextResponse, type NextRequest } from "next/server";

import { findFriendBySessionCookie } from "@/lib/friends";
import { SESSION_COOKIE_NAME } from "@/lib/session";

const OWNER_ONLY_PATHS = ["/admin"];

export function proxy(request: NextRequest) {
  const friend = findFriendBySessionCookie(request.cookies.get(SESSION_COOKIE_NAME)?.value);
  if (!friend) return NextResponse.redirect(new URL("/ask-for-your-link", request.url));

  const { pathname } = request.nextUrl;
  const isOwnerOnlyPath = OWNER_ONLY_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
  if (isOwnerOnlyPath && !friend.isOwner) return NextResponse.rewrite(new URL("/not-found", request.url));

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!join/|rsvp/|ask-for-your-link|not-found|_next/static|_next/image|avatars/|email/|favicon.ico|icon|apple-icon|manifest).*)",
  ],
};
