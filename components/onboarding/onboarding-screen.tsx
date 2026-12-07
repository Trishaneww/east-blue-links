import type { ReactNode } from "react";

import { WelcomeBanner } from "@/components/welcome-banner";

interface OnboardingScreenProps {
  hasBannerOnPhone?: boolean;
  children: ReactNode;
}

export function OnboardingScreen({ hasBannerOnPhone = false, children }: OnboardingScreenProps) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-2">
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:items-center lg:justify-center lg:bg-panel lg:px-12">
        <div className="w-full max-w-lg">
          <WelcomeBanner />
        </div>
      </aside>
      <div className="lg:flex lg:min-h-dvh lg:items-center lg:justify-center lg:px-12">
        <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pt-[52px] pb-9 lg:mx-0 lg:min-h-0 lg:px-0 lg:py-16">
          {hasBannerOnPhone && (
            <div className="lg:hidden">
              <WelcomeBanner />
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
