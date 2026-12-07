import type { AvatarId } from "@/constants/avatars";
import type { OnboardingStep } from "@/constants/onboarding";
import { findAvatarOption } from "@/lib/avatars";
import { formatDateList, formatDateRange } from "@/lib/formatters";
import type { ProfileForm } from "@/lib/profile-settings";

export interface OnboardingForm extends ProfileForm {
  busyDates: string[];
}

export function formatContinueLabel(step: OnboardingStep, avatarId: AvatarId | null) {
  if (step === "invite") return "Get started";
  if (step === "all-set") return "Open the calendar";
  if (step !== "avatar") return "Continue";

  const pickedAvatar = findAvatarOption(avatarId);
  return pickedAvatar ? `Claim ${pickedAvatar.name} and continue` : "Pick a character";
}

export function buildOnboardingSummaryRows(form: OnboardingForm) {
  return [
    { label: "Avatar", value: findAvatarOption(form.avatarId)?.name ?? "None" },
    { label: "Home", value: formatDateRange(form.homeFrom, form.homeTo) },
    { label: "Busy days", value: formatDateList(form.busyDates) },
    { label: "Invites", value: form.hasEmailOptIn ? "By email" : "Off" },
  ];
}
