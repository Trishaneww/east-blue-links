import type { ReactNode } from "react";

import { OnboardingScreen } from "@/components/onboarding/onboarding-screen";

export function WelcomeScreen({ children }: { children: ReactNode }) {
  return <OnboardingScreen hasBannerOnPhone>{children}</OnboardingScreen>;
}
