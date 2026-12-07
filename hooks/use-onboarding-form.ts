"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import { toast } from "sonner";

import { saveBusyDates } from "@/actions/availability";
import { claimAvatar, loadAvatarClaims } from "@/actions/avatar";
import { completeOnboarding, saveProfile } from "@/actions/profile";
import { FIRST_STEP_INDEX_AFTER_SIGN_IN, ONBOARDING_STEPS } from "@/constants/onboarding";
import { formatAvatarTakenMessage } from "@/lib/avatars";
import { isDateWithin } from "@/lib/calendar-grid";
import type { OnboardingForm } from "@/lib/onboarding";
import type { AvatarClaim } from "@/lib/profiles";

interface UseOnboardingFormOptions {
  initialForm: OnboardingForm;
  initialAvatarClaims: AvatarClaim[];
}

export function useOnboardingForm({ initialForm, initialAvatarClaims }: UseOnboardingFormOptions) {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(FIRST_STEP_INDEX_AFTER_SIGN_IN);
  const [form, setForm] = useState(initialForm);
  const [avatarClaims, setAvatarClaims] = useState(initialAvatarClaims);
  const [isPending, startTransition] = useTransition();

  const step = ONBOARDING_STEPS[stepIndex];
  const busyDates = useMemo(() => new Set(form.busyDates), [form.busyDates]);

  useEffect(() => {
    if (step !== "avatar") return;
    loadAvatarClaims()
      .then(setAvatarClaims)
      .catch(() => toast.error("Couldn't check which characters are taken."));
  }, [step]);

  function update(changes: Partial<OnboardingForm>) {
    setForm((currentForm) => ({ ...currentForm, ...changes }));
  }

  function toggleBusyDate(isoDate: string) {
    const nextBusyDates = new Set(busyDates);
    if (nextBusyDates.has(isoDate)) nextBusyDates.delete(isoDate);
    else nextBusyDates.add(isoDate);
    update({ busyDates: [...nextBusyDates].sort() });
  }

  function goBack() {
    setStepIndex((currentIndex) => Math.max(0, currentIndex - 1));
  }

  function goForward() {
    setStepIndex((currentIndex) => Math.min(ONBOARDING_STEPS.length - 1, currentIndex + 1));
  }

  function continueFromStep() {
    startTransition(async () => {
      try {
        await saveStep();
      } catch {
        toast.error("Couldn't save that. Try again.");
      }
    });
  }

  async function saveStep() {
    switch (step) {
      case "invite":
        goForward();
        return;
      case "dates":
        await saveProfile({ homeFrom: form.homeFrom, homeTo: form.homeTo, comingFrom: form.comingFrom });
        update({ busyDates: form.busyDates.filter((date) => isDateWithin(date, form.homeFrom, form.homeTo)) });
        goForward();
        return;
      case "busy-days":
        await saveBusyDates(form.busyDates);
        goForward();
        return;
      case "avatar":
        await saveAvatarClaim();
        return;
      case "all-set":
        await completeOnboarding({ hasEmailOptIn: form.hasEmailOptIn });
        router.replace("/");
        return;
    }
  }

  async function saveAvatarClaim() {
    if (!form.avatarId) return;
    const claimResult = await claimAvatar(form.avatarId);
    setAvatarClaims(claimResult.avatarClaims);

    if (claimResult.type === "taken") {
      toast.error(formatAvatarTakenMessage(form.avatarId, claimResult.takenByName));
      update({ avatarId: null });
      return;
    }
    goForward();
  }

  return {
    step,
    stepIndex,
    form,
    busyDates,
    avatarClaims,
    isPending,
    update,
    toggleBusyDate,
    goBack,
    goForward,
    continueFromStep,
  };
}
