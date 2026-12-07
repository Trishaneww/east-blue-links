import "server-only";
import { and, asc, eq } from "drizzle-orm";

import { db } from "@/db/client";
import { availability } from "@/db/schema";
import { listDatesBetween } from "@/lib/calendar-grid";
import type { HomeDates } from "@/lib/home-dates";

export async function listBusyDates(friendId: string) {
  const busyRows = await db
    .select({ date: availability.date })
    .from(availability)
    .where(and(eq(availability.friendId, friendId), eq(availability.status, "busy")))
    .orderBy(asc(availability.date));
  return busyRows.map((row) => row.date);
}

export function buildHomeAvailabilityRows(friendId: string, { homeFrom, homeTo }: HomeDates, busyDates: Set<string>) {
  return listDatesBetween(homeFrom, homeTo).map((date) => ({
    friendId,
    date,
    status: busyDates.has(date) ? ("busy" as const) : ("free" as const),
  }));
}
