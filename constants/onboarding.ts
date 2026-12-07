import { CALENDAR_END_DATE } from "@/constants/calendar";

export const DEFAULT_HOME_FROM = "2026-12-18";
export const DEFAULT_HOME_TO = CALENDAR_END_DATE;
export const COMING_FROM_MAX_LENGTH = 80;

export const ONBOARDING_STEPS = ["invite", "dates", "busy-days", "avatar", "all-set"] as const;
export type OnboardingStep = (typeof ONBOARDING_STEPS)[number];

// The invite step was already shown on /join, so signing in lands on the dates step.
export const FIRST_STEP_INDEX_AFTER_SIGN_IN = ONBOARDING_STEPS.indexOf("dates");
