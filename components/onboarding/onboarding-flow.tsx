"use client";

import { AllSetStep } from "@/components/onboarding/all-set-step";
import { AvatarStep } from "@/components/onboarding/avatar-step";
import { BusyDaysStep } from "@/components/onboarding/busy-days-step";
import { DatesStep } from "@/components/onboarding/dates-step";
import { InviteStep } from "@/components/onboarding/invite-step";
import { OnboardingHeader } from "@/components/onboarding/onboarding-header";
import { OnboardingScreen } from "@/components/onboarding/onboarding-screen";
import { Button } from "@/components/ui/button";
import { useOnboardingForm } from "@/hooks/use-onboarding-form";
import type { CrewMember } from "@/lib/crew";
import { formatContinueLabel, type OnboardingForm } from "@/lib/onboarding";
import type { AvatarClaim } from "@/lib/profiles";

interface OnboardingFlowProps {
  currentFriend: { id: string; name: string; email: string };
  owner: CrewMember;
  crewSize: number;
  initialForm: OnboardingForm;
  initialAvatarClaims: AvatarClaim[];
}

export function OnboardingFlow({ currentFriend, owner, crewSize, initialForm, initialAvatarClaims }: OnboardingFlowProps) {
  const onboarding = useOnboardingForm({ initialForm, initialAvatarClaims });
  const { step, stepIndex, form, isPending } = onboarding;

  return (
    <OnboardingScreen hasBannerOnPhone={step === "invite"}>
      {step !== "invite" && (
        <OnboardingHeader
          stepIndex={stepIndex}
          canGoBack={step !== "all-set"}
          onBack={onboarding.goBack}
          onSkip={step === "busy-days" ? onboarding.goForward : undefined}
        />
      )}

      {step === "invite" && <InviteStep owner={owner} crewSize={crewSize} />}
      {step === "dates" && <DatesStep form={form} update={onboarding.update} />}
      {step === "busy-days" && (
        <BusyDaysStep form={form} busyDates={onboarding.busyDates} onToggleDate={onboarding.toggleBusyDate} />
      )}
      {step === "avatar" && (
        <AvatarStep
          currentFriendId={currentFriend.id}
          email={currentFriend.email}
          form={form}
          avatarClaims={onboarding.avatarClaims}
          update={onboarding.update}
        />
      )}
      {step === "all-set" && <AllSetStep friendName={currentFriend.name} form={form} />}

      <div className="mt-auto pt-6 lg:mt-10 lg:pt-0">
        <Button
          size="lg"
          className="w-full"
          disabled={isPending || (step === "avatar" && !form.avatarId)}
          onClick={onboarding.continueFromStep}
        >
          {formatContinueLabel(step, form.avatarId)}
        </Button>
        {step === "invite" && (
          <p className="mt-3 text-center text-caption text-ink-muted">Takes about a minute. No password needed.</p>
        )}
      </div>
    </OnboardingScreen>
  );
}
