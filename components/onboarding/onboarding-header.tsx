import { ChevronLeft } from "lucide-react";

import { ProgressDots } from "@/components/onboarding/progress-dots";
import { Button } from "@/components/ui/button";

interface OnboardingHeaderProps {
  stepIndex: number;
  canGoBack: boolean;
  onBack: () => void;
  onSkip?: () => void;
}

export function OnboardingHeader({ stepIndex, canGoBack, onBack, onSkip }: OnboardingHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      {canGoBack ? (
        <Button variant="outline" size="icon-lg" className="size-10 rounded-full" aria-label="Back" onClick={onBack}>
          <ChevronLeft className="size-[18px]" strokeWidth={2} />
        </Button>
      ) : (
        <span className="w-10" />
      )}
      <ProgressDots activeStepIndex={stepIndex} />
      {onSkip ? (
        <Button variant="ghost" className="min-w-10 px-0 text-sm text-ink-secondary" onClick={onSkip}>
          Skip
        </Button>
      ) : (
        <span className="w-10" />
      )}
    </div>
  );
}
