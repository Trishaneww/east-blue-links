import { ONBOARDING_STEPS } from "@/constants/onboarding";
import { cn } from "@/lib/utils";

export function ProgressDots({ activeStepIndex }: { activeStepIndex: number }) {
  return (
    <div
      className="flex items-center gap-1.5"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={ONBOARDING_STEPS.length}
      aria-valuenow={activeStepIndex + 1}
      aria-label="Onboarding progress"
    >
      {ONBOARDING_STEPS.map((step, stepIndex) => (
        <span
          key={step}
          className={cn(
            "h-1.5 rounded-full",
            stepIndex === activeStepIndex ? "w-[22px] bg-brand" : "w-1.5",
            stepIndex < activeStepIndex && "bg-brand-faded",
            stepIndex > activeStepIndex && "bg-control-off",
          )}
        />
      ))}
    </div>
  );
}
