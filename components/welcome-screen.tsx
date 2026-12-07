import type { ReactNode } from "react";

import { EastBlueLogo } from "@/components/east-blue-logo";
import { SeaChartIllustration } from "@/components/sea-chart-illustration";

export function WelcomeScreen({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-5 pt-[52px] pb-9">
      <EastBlueLogo />
      <div className="mt-5">
        <SeaChartIllustration />
      </div>
      {children}
    </main>
  );
}
