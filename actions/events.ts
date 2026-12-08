"use server";

import { and, eq, isNotNull, isNull } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { z } from "zod";

import { db } from "@/db/client";
import { activity, eventInvites, events, rsvps } from "@/db/schema";
import { requireCurrentFriend } from "@/lib/current-friend";
import { findVisibleEvent } from "@/lib/events";
import { getFriends } from "@/lib/friends";
import { buildPlanChanges, hasScheduleChange } from "@/lib/plan-changes";
import { sendPlanEmails } from "@/lib/plan-emails";
import { listLockedInviteeIds, planSchema, type PlanForm, type PlanValues } from "@/lib/plan-form";

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

const eventIdSchema = z.uuid();

export async function createEvent(input: PlanForm) {
  const friend = await requireCurrentFriend();
  const plan = planSchema.parse(input);
  const invitedFriendIds = normalizeInvitedFriendIds(plan, listLockedInviteeIds(friend.id, friend.id));

  const eventId = await db.transaction(async (transaction) => {
    const [createdEvent] = await transaction
      .insert(events)
      .values({ ...buildEventColumns(plan), createdBy: friend.id })
      .returning({ id: events.id });
    await replaceInvites(transaction, createdEvent.id, invitedFriendIds);
    await transaction.insert(rsvps).values({ eventId: createdEvent.id, friendId: friend.id, status: "in" });
    await transaction.insert(activity).values({ eventId: createdEvent.id, friendId: friend.id, action: "created" });
    return createdEvent.id;
  });

  after(() => sendPlanEmails("invite", eventId, friend.id));
  revalidatePath("/", "layout");
  return { eventId };
}

/**
 * Saves an edit and logs which fields changed as `[old, new]` pairs, so Activity can show a diff.
 * Saving with nothing changed writes nothing, so the feed never shows an empty edit.
 */
export async function updateEvent(eventId: string, input: PlanForm) {
  const friend = await requireCurrentFriend();
  const existingEvent = await requireVisibleEvent(friend.id, eventId);
  const plan = planSchema.parse(input);
  const invitedFriendIds = normalizeInvitedFriendIds(plan, listLockedInviteeIds(existingEvent.createdBy, friend.id));
  const changes = buildPlanChanges(existingEvent, { ...plan, invitedFriendIds });
  if (!changes) return;

  await db.transaction(async (transaction) => {
    await transaction
      .update(events)
      .set({ ...buildEventColumns(plan), updatedBy: friend.id, updatedAt: new Date() })
      .where(and(eq(events.id, existingEvent.id), isNull(events.deletedAt)));
    await replaceInvites(transaction, existingEvent.id, invitedFriendIds);
    await transaction.insert(activity).values({ eventId: existingEvent.id, friendId: friend.id, action: "edited", changes });
  });

  if (hasScheduleChange(changes)) after(() => sendPlanEmails("update", existingEvent.id, friend.id, existingEvent));
  revalidatePath("/", "layout");
}

export async function deleteEvent(eventId: string) {
  const friend = await requireCurrentFriend();
  const existingEvent = await requireVisibleEvent(friend.id, eventId);

  await db.transaction(async (transaction) => {
    await transaction
      .update(events)
      .set({ deletedAt: new Date(), deletedBy: friend.id })
      .where(and(eq(events.id, existingEvent.id), isNull(events.deletedAt)));
    await transaction.insert(activity).values({ eventId: existingEvent.id, friendId: friend.id, action: "deleted" });
  });

  revalidatePath("/", "layout");
}

export async function restoreEvent(eventId: string) {
  const friend = await requireCurrentFriend();
  const deletedEvent = await findVisibleEvent(friend.id, eventIdSchema.parse(eventId), { isDeleted: true });
  if (!deletedEvent) throw new Error("That plan isn't deleted, or you can't see it");

  await db.transaction(async (transaction) => {
    await transaction
      .update(events)
      .set({ deletedAt: null, deletedBy: null })
      .where(and(eq(events.id, deletedEvent.id), isNotNull(events.deletedAt)));
    await transaction.insert(activity).values({ eventId: deletedEvent.id, friendId: friend.id, action: "restored" });
  });

  revalidatePath("/", "layout");
}

async function requireVisibleEvent(friendId: string, eventId: string) {
  const visibleEvent = await findVisibleEvent(friendId, eventIdSchema.parse(eventId));
  if (!visibleEvent) throw new Error("That plan doesn't exist, or you can't see it");
  return visibleEvent;
}

function buildEventColumns(plan: PlanValues) {
  return {
    title: plan.title,
    type: plan.type,
    visibility: plan.visibility,
    startDate: plan.startDate,
    endDate: plan.endDate,
    isAllDay: plan.isAllDay,
    startTime: plan.startTime,
    endTime: plan.endTime,
    location: plan.location,
    notes: plan.notes,
  };
}

/** Settles an invited-only plan's invite list: adds the locked invitees and drops unknown friends. A plan for everyone has no invites. */
function normalizeInvitedFriendIds(plan: PlanValues, lockedInviteeIds: string[]) {
  if (plan.visibility === "everyone") return [];
  const knownFriendIds = new Set(getFriends().map((friend) => friend.id));
  const invitedFriendIds = [...plan.invitedFriendIds, ...lockedInviteeIds].filter((friendId) => knownFriendIds.has(friendId));
  return [...new Set(invitedFriendIds)].sort();
}

async function replaceInvites(transaction: Transaction, eventId: string, invitedFriendIds: string[]) {
  await transaction.delete(eventInvites).where(eq(eventInvites.eventId, eventId));
  if (invitedFriendIds.length === 0) return;
  await transaction.insert(eventInvites).values(invitedFriendIds.map((friendId) => ({ eventId, friendId })));
}
