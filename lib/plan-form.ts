import { z } from "zod";

import {
  DEFAULT_START_TIME,
  EVENT_LOCATION_MAX_LENGTH,
  EVENT_NOTES_MAX_LENGTH,
  EVENT_TITLE_MAX_LENGTH,
  EVENT_TYPES,
  EVENT_VISIBILITIES,
} from "@/constants/events";
import type { CalendarEvent } from "@/lib/events";
import { calendarDateSchema } from "@/lib/validation";

const optionalTimeSchema = z
  .union([z.iso.time({ precision: -1 }), z.literal("")])
  .transform((time) => time || null);

export const planSchema = z
  .object({
    title: z.string().trim().min(1, "Give the plan a name").max(EVENT_TITLE_MAX_LENGTH),
    type: z.enum(EVENT_TYPES),
    startDate: calendarDateSchema,
    endDate: calendarDateSchema,
    isAllDay: z.boolean(),
    startTime: optionalTimeSchema,
    endTime: optionalTimeSchema,
    location: buildOptionalTextSchema(EVENT_LOCATION_MAX_LENGTH),
    notes: buildOptionalTextSchema(EVENT_NOTES_MAX_LENGTH),
    visibility: z.enum(EVENT_VISIBILITIES),
    invitedFriendIds: z.array(z.string()),
  })
  .refine((plan) => plan.endDate >= plan.startDate, { message: "The end date can't be before the start", path: ["endDate"] })
  .refine((plan) => plan.type === "trip" || plan.endDate === plan.startDate, {
    message: "A link is a single day",
    path: ["endDate"],
  })
  .refine((plan) => plan.isAllDay || plan.startTime, { message: "Pick a start time", path: ["startTime"] })
  .refine((plan) => plan.isAllDay || !plan.startTime || !plan.endTime || plan.endTime > plan.startTime, {
    message: "The end time has to be after the start",
    path: ["endTime"],
  })
  .transform((plan) => ({
    ...plan,
    startTime: plan.isAllDay ? null : plan.startTime,
    endTime: plan.isAllDay ? null : plan.endTime,
    invitedFriendIds: plan.visibility === "invited" ? [...new Set(plan.invitedFriendIds)].sort() : [],
  }));

function buildOptionalTextSchema(maxLength: number) {
  return z
    .string()
    .trim()
    .max(maxLength)
    .transform((text) => text || null);
}

export type PlanForm = z.input<typeof planSchema>;
export type PlanValues = z.output<typeof planSchema>;

export function buildNewPlanForm(startDate: string): PlanForm {
  return {
    title: "",
    type: "link",
    startDate,
    endDate: startDate,
    isAllDay: false,
    startTime: DEFAULT_START_TIME,
    endTime: "",
    location: "",
    notes: "",
    visibility: "everyone",
    invitedFriendIds: [],
  };
}

export function buildPlanFormFromEvent(event: CalendarEvent): PlanForm {
  return {
    title: event.title,
    type: event.type,
    startDate: event.startDate,
    endDate: event.endDate,
    isAllDay: event.isAllDay,
    startTime: event.startTime?.slice(0, 5) ?? "",
    endTime: event.endTime?.slice(0, 5) ?? "",
    location: event.location ?? "",
    notes: event.notes ?? "",
    visibility: event.visibility,
    invitedFriendIds: event.invitedFriendIds,
  };
}

/** Lists who can't be taken off an invited-only plan: its creator, and whoever is editing it so they don't lock themselves out. */
export function listLockedInviteeIds(creatorId: string, currentFriendId: string) {
  return [...new Set([creatorId, currentFriendId])];
}

export function isPlanFormReady(form: PlanForm) {
  return planSchema.safeParse(form).success;
}
