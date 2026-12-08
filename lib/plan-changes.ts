import type { ActivityChange } from "@/lib/activity";
import type { CalendarEvent } from "@/lib/events";
import type { PlanValues } from "@/lib/plan-form";

export const TRACKED_PLAN_FIELDS = [
  "title",
  "type",
  "startDate",
  "endDate",
  "isAllDay",
  "startTime",
  "endTime",
  "location",
  "notes",
  "visibility",
  "invitedFriendIds",
] as const;

export type TrackedPlanField = (typeof TRACKED_PLAN_FIELDS)[number];
export type PlanChanges = Partial<Record<TrackedPlanField, ActivityChange>>;

export function buildPlanChanges(existingEvent: CalendarEvent, nextPlan: PlanValues): PlanChanges | null {
  const changes: PlanChanges = {};
  for (const field of TRACKED_PLAN_FIELDS) {
    const previousValue = normalizeFieldValue(field, existingEvent[field]);
    const nextValue = normalizeFieldValue(field, nextPlan[field]);
    if (JSON.stringify(previousValue) !== JSON.stringify(nextValue)) changes[field] = [previousValue, nextValue];
  }
  return Object.keys(changes).length > 0 ? changes : null;
}

const SCHEDULE_FIELDS: TrackedPlanField[] = ["startDate", "endDate", "isAllDay", "startTime", "endTime"];

export function hasScheduleChange(changes: PlanChanges) {
  return SCHEDULE_FIELDS.some((field) => field in changes);
}

function normalizeFieldValue(field: TrackedPlanField, value: unknown) {
  // Postgres returns times as HH:MM:SS while the form sends HH:MM; compare them at minute precision.
  if ((field === "startTime" || field === "endTime") && typeof value === "string") return value.slice(0, 5);
  return value ?? null;
}
